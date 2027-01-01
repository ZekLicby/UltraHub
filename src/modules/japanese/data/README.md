# Conteúdo e currículo de japonês

## Percursos N5 e N4 v1

`curriculum.ts` define 10 unidades em sequência. `courseLessons.ts` contém 20 lições originais, com duas lições por unidade. Cada lição inclui objetivo, texto em japonês, tradução de apoio, vocabulário contextual, explicação gramatical, exemplos, pergunta de compreensão com feedback, produção aberta e atividade oral. Algumas lições também incluem foco de kanji com componentes, palavra de contexto e mnemônico identificado como recurso de memória.

`unitCheckpoints.ts` contém um checkpoint formativo ao fim de cada unidade, com três perguntas de compreensão, vocabulário e gramática. Cada pergunta aponta para a lição correspondente para orientar uma retomada quando necessário. Os objetivos e perguntas devem corresponder ao conteúdo ensinado: a Unidade 7 agora verifica uma instrução de direção, e a Unidade 9 verifica o dia alternativo combinado após um convite.

`kanaCourse.ts` organiza 16 microlições de hiragana e katakana intercaladas nas unidades N5 1–9. As etapas partem de grupos básicos e seguem para marcas sonoras, combinações e ritmo. Cada uma inclui som/forma, notas didáticas, exemplos de áudio quando aplicável e uma checagem de recuperação. `courseProgress.ts` persiste tentativas e aprovação localmente. O N4 parte do kana estudado no N5 e trabalha kana e kanji dentro de palavras, frases e tarefas. Um diagnóstico de entrada adaptativo por grupos ainda está planejado.

`contentStatus: 'available'` significa que as lições correspondentes podem ser abertas no app. Não significa domínio do conteúdo nem certifica cobertura exaustiva de todos os itens possíveis de um exame JLPT. A sequência é um currículo interno alinhado ao objetivo geral do N5, não uma lista oficial de gramática, vocabulário ou kanji.

`curriculumN4.ts`, `courseLessonsN4.ts` e `unitCheckpointsN4.ts` definem um percurso N4 inicial com 10 unidades, 20 lições e 10 checkpoints formativos. O N4 é liberado após a conclusão do percurso N5. Seus conteúdos trabalham experiências, planos, possibilidade, razões, regras, pedidos, mudanças, condições, opiniões e relatos. A sequência é uma proposta interna orientada às habilidades gerais do nível e ainda precisa de revisão linguística proficiente e validação com estudantes.

`sentenceMining.ts` deriva frases mineráveis dos exemplos gramaticais autorais, preservando o japonês, o sentido em português e a lição de origem. A pessoa salva exemplos completos na lição; apenas esses IDs selecionados ficam elegíveis como novos cartões SRS.

`writingVocabulary.ts` organiza o treino livre em 10 temas de 14 palavras. Cada entrada tem uma ilustração, leitura em kana, grafia de referência, significado e exemplo traduzido. O identificador da ilustração distingue palavras com a mesma leitura, como 髪 e 紙. Os temas são independentes da progressão do JLPT.

`writing/` guarda as ilustrações e os traços usados pelo caderno, com as licenças em `credits.txt`. Para atualizar os dados, consulte o [guia de implementação](../../../../IMPLEMENTACAO_JOGO_ESCRITA_JAPONESA.md).

## Decisões pedagógicas e de implementação

- O percurso parte de sons, kana e interação inicial e avança por apresentações, objetos, rotina, alimentação, família, lugares, transporte, passado e planos.
- Cada unidade tem objetivos “consigo fazer” e pré-requisitos. A interface libera em sequência a etapa de kana, as lições de idioma e o checkpoint; conteúdos concluídos podem ser revistos e não são chamados de retenção.
- A tradução fica sob demanda para incentivar compreensão pelo contexto e pelo áudio.
- A produção escrita não recebe nota automática. A pessoa escreve primeiro e compara sua resposta com critérios e um exemplo.
- A fala usa prática guiada e síntese `ja-JP` do navegador; ainda não há gravação nem avaliação acústica automática.
- O apoio de romaji aparece apenas como pista temporária nas microlições de novos grupos. A recordação guiada usa áudio e escrita japonesa; o treino livre continua disponível separadamente.
- As etapas incluem formas básicas, dakuten/handakuten, combinações com ゃ・ゅ・ょ, sons comuns de empréstimos, vogais longas e pequeno っ. O traçado é livre, sem checagem de ordem.
- Vocabulário elegível para novos cartões SRS vem de lições concluídas; revisões já vencidas continuam prioritárias.
- O catálogo SRS também inclui os vocábulos das lições que ainda não existem no catálogo geral. Uma palavra salva pelo painel contextual torna-se elegível sem forçar uma avaliação inicial; palavras curriculares novas aceitam a leitura escrita em kana.
- As lições cobrem os pontos declarados nos objetivos: o passado de verbos inclui `ませんでした`, as instruções de direção aparecem junto de `まっすぐ` e direita/esquerda, e a lição de convite pratica disponibilidade e alternativa de dia.
- As microlições de kana agora fazem parte dos pré-requisitos de progressão N5 e aparecem distribuídas conforme as unidades passam a usar essas formas. A aprovação local registra prática, não domínio ou retenção a longo prazo.
- Mnemônicos de kanji são identificados como associação visual e não substituem estudo de leitura ou contexto. Componentes não são apresentados como tradução literal nem etimologia quando forem apenas um apoio de memória.

## Arquivos relacionados

- `curriculum.ts`: objetivos, sequência, pré-requisitos, foco de cada unidade e IDs das lições.
- `curriculumN4.ts`: objetivos, sequência, pré-requisitos e focos das unidades N4.
- `curriculumLevels.ts`: registro de níveis disponíveis e planejados.
- `courseLessonsN4.ts`: conteúdo das 20 lições N4.
- `unitCheckpointsN4.ts`: perguntas formativas de compreensão, vocabulário e gramática para as unidades N4.
- `kanaCourse.ts`: conteúdo das microlições de hiragana/katakana integradas às unidades N5.
- `courseLessons.ts`: conteúdo didático e exercícios para as 20 lições.
- `sentenceMining.ts`: exemplos de frase completos, seus sentidos e IDs estáveis usados no SRS.
- `../learning/catalog.ts`: catálogo do SRS, incluindo palavras do currículo e os modos de recordação correspondentes.
- `lessons.ts`: conteúdo original da lição “Uma manhã no caminho”, reutilizado no curso.
- `../learning/courseProgress.ts`: progresso local, acesso sequencial, vocabulário e frases salvos para o SRS.
- `../../../pages/Japanese/CoursePage/`: mapa interativo do percurso.
- `../../../pages/Japanese/LessonPage/`: experiência de estudo de cada lição.

## Referências consultadas

- [JLPT — níveis N1–N5](https://www.jlpt.jp/sp/e/about/levelsummary.html): descreve N4 em termos de leitura de temas cotidianos com vocabulário e kanji básicos e compreensão geral de conversas diárias faladas lentamente, e N5 em termos de expressões e textos típicos com kana e kanji básicos. A página apresenta descritores de habilidade, não uma sequência curricular oficial.
- [Irodori Elementary 1](https://www.irodori.jpf.go.jp/en/elementary01/pdf.html) e [Irodori Elementary 2](https://www.irodori.jpf.go.jp/en/elementary02/pdf.html): referências públicas de materiais comunicativos A2 organizados por temas e tarefas. A2 não é apresentado como equivalente a N4 e o material não é reproduzido.
- [Irodori Starter — lição 12, notas de gramática](https://www.irodori.jpf.go.jp/assets/data/starter/pdf/X_L12.pdf#page=20): referência para `V-ませんか` como convite e `V-ましょう` como proposta compartilhada.
- [Irodori Starter — lição 17, notas de gramática](https://www.irodori.jpf.go.jp/assets/data/starter/pdf/X_L17_au.pdf#page=19): referência para `V-ました` e `V-ませんでした` no passado e para o uso contextual do não passado.
- [Irodori — sumário do nível Starter A1](https://www.irodori.jpf.go.jp/assets/data/starter/pdf/X_contents_en.pdf) e [abordagem](https://www.irodori.jpf.go.jp/en/about.html): referências públicas para estruturar objetivos comunicativos e conteúdos cotidianos; A1 não é tratado como equivalente a N5 e o material não é reproduzido.

## Próximas etapas

- Revisar o N5 e o N4 com pessoa proficiente e observar estudantes usando os percursos.
- Validar as 16 etapas de kana com iniciantes: tamanho, feedback, critério de 80% e transição entre os grupos.
- Criar o diagnóstico curto de kana na entrada dos níveis posteriores, recomendando só os grupos com baixo desempenho.
- Avaliar demonstração da ordem dos traços, áudio nativo e feedback de fala e escrita antes de oferecer avaliação automática.
- Ampliar kanji e palavras em contexto, sem apresentar listas internas como oficiais do JLPT.
- Definir e revisar os currículos N3, N2 e N1 antes de disponibilizá-los, com conversação, pronúncia e escrita avançando junto com vocabulário e gramática.

## Validação pendente

As lições são uma primeira edição autoral e passaram por uma revisão editorial interna de alinhamento entre objetivos, conteúdo e checkpoints. Antes de apresentar o curso como conteúdo curricular validado, ainda convém revisar as explicações e exemplos com uma pessoa proficiente em japonês e observar um estudante iniciante usando o percurso. O traçado das lições é livre. O caderno de escrita demonstra a ordem dos traços e deixa a comparação da caligrafia a cargo do estudante. O JLPT informa habilidades gerais por nível, sem oferecer uma sequência pedagógica oficial a ser copiada.
