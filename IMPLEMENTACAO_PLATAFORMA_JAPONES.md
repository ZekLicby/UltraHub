# Implementação do design Pen.dev — Plataforma de japonês

**Projeto:** UltraHub  
**Fonte visual:** `untitled.pen`, na raiz do projeto  
**Atualizado:** 07/12/2026

Este documento registra as decisões práticas e as alterações feitas para transformar as pranchetas do Pen.dev em interfaces funcionais. Ele descreve critérios de implementação, não raciocínio interno privado.

As lacunas e próximas revisões curriculares estão organizadas em [ROADMAP_JAPONES.md](./ROADMAP_JAPONES.md); itens futuros não representam funcionalidades já entregues.

## Como interpretei o design

O arquivo Pen foi tratado como referência de hierarquia, conteúdo e estados de tela. A implementação precisa se encaixar no produto que já existe: React, TypeScript, rotas atuais, AppShell, componentes compartilhados e tokens reais de `src/tokens`.

Os tokens preservados usam os azuis do UltraHub — claro `#2952cc` e escuro `#5470e0` — junto aos fundos, superfícies, bordas e cores semânticas existentes. Tipografia, espaçamento, raios e breakpoints também permanecem os do projeto. A paleta violeta do briefing genérico não foi aplicada.

Pranchetas consideradas: Dashboard Desktop e Mobile; Lição e compreensão; Revisão SRS Desktop e Mobile; Estatísticas; Perfil e configurações; Biblioteca de componentes e guia do design system.

## Decisões que guiaram a implementação

1. **Preservar a estrutura do app.** As páginas reutilizam o AppShell, a sidebar existente no desktop, a navegação compacta no mobile e os componentes e tokens compartilhados.
2. **Conectar os elementos visuais a dados reais.** Metas, minutos, sequência, revisões e desempenho vêm do armazenamento de aprendizagem. Os valores de demonstração do canvas não foram copiados como se fossem dados do usuário.
3. **Priorizar Active Recall e contexto.** A lição oferece texto e áudio antes da tradução; a revisão pede uma resposta escrita antes de revelar significado e exemplo.
4. **Usar o FSRS existente.** As quatro avaliações de recordação são enviadas ao scheduler `ts-fsrs`. A avaliação de lembrança e a dificuldade percebida são registradas de forma explícita.
5. **Manter os limites das funcionalidades honestos.** Síntese de voz, gravação local e roleplay roteirizado não são apresentados como áudio nativo, correção automática ou professor de IA.
6. **Adaptar cada tela ao mobile.** O dashboard prioriza a próxima atividade; lição, revisão, estatísticas e perfil reorganizam conteúdo em coluna e mantêm alvos de toque acessíveis.
7. **Dar retorno antes de avançar.** A compreensão exige acerto após feedback e nova tentativa; o rascunho escrito é preservado para a próxima visita.
8. **Organizar a prática de kana em etapas.** Separar caracteres básicos, marcas sonoras e combinações torna o treino auditivo e de escrita mais gradual, sem manter romaji como legenda.

## O que foi implementado

### Trilha curricular N5

- `curriculum.ts` organiza 10 unidades com objetivos observáveis, pré-requisitos e foco por habilidade.
- `courseLessons.ts` contém 20 lições autorais com input contextual, vocabulário, explicação, pergunta com feedback, produção escrita aberta, prática oral e foco de kanji em etapas selecionadas.
- `unitCheckpoints.ts` define 10 checkpoints formativos, três questões por unidade: compreensão, vocabulário e gramática, cada uma ligada à lição que ensina o conteúdo.
- `CoursePage` apresenta objetivos, progresso e acesso sequencial; `LessonPage` carrega a lição pelo ID e permite rever etapas concluídas.
- A última lição leva ao checkpoint da unidade. Registrar as três respostas libera a unidade seguinte sem exigir nota mínima; erros mostram explicação e link para retomar a lição relacionada.
- O histórico de checkpoint guarda respostas por habilidade, data e unidade, até 20 tentativas por unidade; as avaliações também alimentam as estatísticas de leitura, vocabulário e gramática.
- O progresso curricular é local e fica separado dos eventos de estudo; concluir uma lição não é apresentado como prova de retenção.
- Novos cartões de vocabulário no SRS são elegíveis após a palavra aparecer em uma lição concluída.
- A prática de kana está separada em três etapas e inclui grupos básicos, marcas sonoras, combinações usuais e exemplos em áudio para vogais longas e pequeno っ.
- A lição de família agora apresenta uma contagem consistente de quatro pessoas e explica a expressão de moradia; o diálogo de transporte usa um trajeto coerente entre casa e escola.
- O curso é uma edição curricular interna alinhada ao alvo geral N5, não uma lista oficial ou exaustiva de itens do JLPT.

### Dashboard

- Hierarquia de visão geral com meta, CTA recomendado, sequência, revisões, trilha JLPT N5–N1, habilidades, práticas paralelas e atividade recente.
- No mobile, a prioridade passa para a próxima atividade, meta/revisões, habilidades e práticas paralelas.
- Revisões SRS vencidas continuam em primeiro lugar. Sem elas, erros ainda não retomados do checkpoint mais recente podem recomendar a lição relacionada, com a habilidade e o motivo visíveis no dashboard; sem histórico, a primeira sugestão é a lição contextual.
- Ao abrir a lição sugerida, o sistema registra que aquela retomada foi iniciada e remove as questões relacionadas da fila de recomendações. Isso não conta como domínio: a pessoa pode refazer o checkpoint para conferir a recuperação.
- N4–N1 aparecem como etapas futuras, sem avanço ou domínio inventado.

### Lição e compreensão

- 20 lições N5 carregadas por ID, distribuídas em 10 unidades.
- Contexto em japonês, áudio, tradução sob demanda, vocabulário em frases e explicação gramatical em português.
- Pergunta de compreensão com feedback e uma tarefa de produção aberta com critérios e exemplo para autoavaliação.
- Prática oral guiada e mnemônicos de kanji identificados como recursos de memória.
- Kana com etapas guiadas de formas básicas, marcas sonoras e combinações, com áudio, reconhecimento e traçado nas lições iniciais; vogais longas e pequeno っ aparecem em exemplos de áudio. Frases produzidas são salvas localmente para sentence mining.
- Resposta errada de compreensão explica a correção e permite nova tentativa; a lição só é concluída depois de uma resposta correta. Rascunhos de escrita são salvos durante a digitação.

### Revisão SRS

- Prompt centrado, progresso da sessão, áudio conforme a preferência e campo para responder antes de revelar.
- Cartões de vocabulário pedem o significado ou a leitura conforme o tipo; hiragana pede o som correspondente, pois o kana não tem significado lexical.
- Respostas são comparadas às alternativas cadastradas e recebem feedback correto/incorreto. É possível revelar sem responder, registrando o item como incorreto.
- Palavras novas começam pelo significado; o cartão de pronúncia é introduzido separadamente.
- Avaliações De novo, Difícil, Bom e Fácil conectadas ao scheduler FSRS.
- A correção escrita é registrada separadamente da avaliação de esforço usada para calcular o próximo intervalo; a sessão permite avanço explícito para o próximo item.
- A tela usa o AppShell e a navegação padrão, com versão responsiva no mobile.

### Estatísticas

- Tempo de estudo e recordação autoavaliada nas revisões dos últimos 30 dias, sequência e vocabulário acompanhado.
- Gráfico simples com os minutos registrados nos últimos sete dias.
- Desempenho agrupado em escuta, leitura, fala e escrita, mais histórico recente.
- Estados vazios usam dados nulos ou zero real e não simulam proficiência.

### Perfil e configurações

- Meta diária, idioma, etapa JLPT atual, apoio de romaji, ordem/velocidade do áudio, tema, tamanho do texto, contraste e movimento.
- Preferências aplicadas no navegador e tema integrado ao `useTheme` já existente.
- Nome obtido do contexto do AppShell; não foi inventado email ou perfil remoto.

### Prática paralela e componentes

- Hiragana/katakana, kanji, shadowing, roleplay guiado, ditado e escrita continuam disponíveis na trilha paralela.
- `KanaPanel` ganhou modo compacto para reaproveitamento dentro da lição.
- Botão de áudio japonês e campo de texto multilinha são usados nas novas telas junto aos componentes existentes.

### Revisão curricular e alinhamento das etapas — 01/12/2026

- Fiz uma segunda leitura das 20 lições, 10 checkpoints e objetivos do N5, comparando se cada meta declarada aparece no conteúdo e na pergunta de recuperação da unidade.
- A lição de frases de sala agora explica o `か` final antes de o checkpoint perguntar sua função.
- A lição de cidade ensina instruções simples de direção (`まっすぐ`, `みぎ`, `ひだり` e `V-てください`), e o checkpoint avalia a instrução apresentada.
- A lição de passado agora contrasta `ました` e `ませんでした` em contexto, explicação, recuperação e produção.
- A lição de convites agora ensina uma recusa indireta e uma alternativa de disponibilidade; o checkpoint verifica o dia combinado.
- O mapa da primeira unidade ganhou um acesso direto à prática de hiragana e katakana. Ela complementa a trilha sem bloquear o progresso, pois o exercício não verifica domínio da escrita.
- Corrigi a pergunta de compreensão da história da manhã para não atribuir gênero que o texto japonês não informa.
- Esta revisão melhora o alinhamento interno, mas não substitui a revisão linguística de uma pessoa proficiente nem a validação com estudantes iniciantes.

### Integração progressiva de hiragana e katakana ao N5 — 01/12/2026

#### O que pensei antes de implementar

- A prática antiga de kana era opcional e aleatória: ela não ensinava uma sequência nem preparava o iniciante para os caracteres usados nas lições.
- Não é adequado repetir o alfabeto completo como conteúdo novo em N4, N3, N2 e N1. O percurso deve ensinar os sistemas no N5, reutilizá-los em contexto e, quando houver níveis posteriores, usar um diagnóstico para retomar apenas grupos que ainda causam dificuldade.
- Como o repositório só tem currículo N5 implementado, a mudança entrega essa trilha real e deixa N4–N1 como planejados, sem simular lições ou progresso nesses níveis.
- Os blocos foram distribuídos pelas unidades para evitar despejar todos os caracteres antes da primeira interação. A etapa de kana agora é explícita e precisa ser concluída antes das lições e do checkpoint da unidade.

#### O que foi implementado

- Criei `src/modules/japanese/data/kanaCourse.ts` com 16 microlições distribuídas pelas unidades 1–9: hiragana básico, katakana básico, dakuten/handakuten, combinações com kana pequeno, sons de empréstimos e ritmo com vogais longas e pequeno `っ`.
- Cada etapa apresenta grupos manejáveis, áudio e uma pista de leitura temporária; depois pede recuperação ativa do som para a escrita. Uma rodada seleciona até 12 itens e exige pelo menos 80% para avançar; isso registra a etapa estudada, não domínio duradouro.
- Incluí um quadro de traçado livre nos caracteres isolados. Ele não compara a ordem dos traços; a retenção continua sendo reforçada nas unidades posteriores e no SRS.
- Intercalei as IDs de kana nas unidades em `curriculum.ts`. O mapa N5 mostra essas etapas e conta o progresso total da trilha.
- `courseProgress.ts` salva tentativas e etapas aprovadas localmente. Progresso antigo é migrado inferindo as etapas de uma unidade quando já havia uma lição ou checkpoint concluído, para evitar voltar pessoas que já avançaram.
- O dashboard, a trilha, a navegação da lição e o checkpoint reconhecem a nova etapa `kana` e direcionam ao próximo conteúdo na ordem correta.
- Removi o treino aleatório compacto da primeira lição; ele podia misturar caracteres que ainda não tinham sido apresentados. O treino livre permanece disponível na área de prática.

#### Limites e próximos passos

- O curso ainda precisa ser observado com iniciantes e revisado por pessoa proficiente. Síntese de voz, familiaridade com o método e taxa de aprovação de 80% podem precisar de ajuste.
- N4–N1 permanecem planejados. Ao construir esses currículos, adicionar diagnóstico de kana e recomendar revisão de grupos fracos é melhor que repetir todas as lições básicas.
- O traçado permanece sem validação de direção ou ordem dos traços; a síntese de áudio depende das vozes instaladas no navegador.

### Ponte de leitura para quem começa do zero — 02/12/2026

#### O que pensei

- A primeira microlição apresenta vogais, K e S, enquanto o diálogo de cumprimentos também contém kana de unidades posteriores. Sem uma orientação, o iniciante poderia entender que já deveria conseguir decifrar o texto inteiro.
- A leitura deve distinguir exposição de domínio: o áudio e a situação dão suporte ao diálogo completo, enquanto o destaque mostra somente caracteres de etapas já praticadas.
- Não acrescentei romaji permanente nem exigi leitura completa para compreender o primeiro diálogo. Isso preserva a redução gradual do apoio e mantém a compreensão possível pelo áudio e pelo contexto.

#### O que implementei

- Na primeira lição, destaquei dinamicamente os kana que aparecem em etapas concluídas, usando o progresso salvo da pessoa.
- O destaque exige uma tentativa aprovada registrada; progresso migrado de versões antigas não inventa familiaridade com kana que a pessoa pode não ter estudado.
- Incluí uma orientação que explica como usar o destaque e ouvir o restante do diálogo, além do exemplo `あさ` (“manhã”) com áudio, formado por caracteres da primeira etapa.
- Se todos os kana do diálogo já foram praticados, a orientação muda para convidar a pessoa a tentar ler sem o destaque.
- Atualizei `LessonPage.module.css` com estados claros e consistentes com os tokens azuis existentes, além de layout adaptado ao mobile.

#### Limites

- O destaque significa que o caractere foi praticado numa etapa concluída; não garante recordação imediata. O SRS e a leitura em outras lições continuam reforçando a retenção.
- O áudio segue usando síntese `ja-JP` do navegador.

### Consulta contextual de vocabulário e entrada no SRS — 02/12/2026

#### O que pensei

- Para quem está começando, encontrar uma palavra desconhecida não deve interromper a leitura nem obrigar a pessoa a procurar outra tela. A lição precisa explicar a forma, a leitura e o sentido dentro da frase apresentada.
- Mostrar kanji por associação automática de leituras poderia ensinar uma leitura errada. Por isso, conectei a palavra apenas aos focos de kanji cadastrados explicitamente para aquela lição e mantive componentes e mnemônicos identificados como recursos de aprendizagem.
- Salvar uma palavra não equivale a acertá-la numa revisão. A ação deve torná-la elegível ao SRS, preservar o limite diário de cartões novos e deixar que o FSRS comece a agendar intervalos depois de uma resposta real.
- Como os cartões antigos pedem leitura em romaji, palavras curriculares novas usam leitura em kana no modo de recuperação sonora, reduzindo o apoio permanente de romaji.

#### O que implementei

- Adicionei um painel expansível por palavra na lição, com leitura em kana, significado contextual, frase com áudio e detalhes de kanji disponíveis naquela etapa.
- Acrescentei “Salvar para revisão SRS”. A preferência fica em `savedVocabulary`, dentro de `ultrahub-japanese-course-progress`, e passa a compor as palavras elegíveis do plano de estudo.
- Estendi o catálogo SRS com vocábulos do N5 ausentes da lista geral. As respostas de leitura desses cartões curriculares aceitam kana; respostas de significado continuam usando o texto didático da lição.
- Mantive as palavras salvas sujeitas à cota existente de novos itens diários. Nenhum cartão recebe avaliação ou intervalo antes da primeira resposta real.
- Atualizei as instruções locais da lição, do currículo e do módulo de aprendizagem.

#### Limites

- A palavra salva pode aguardar a cota diária antes de entrar na sessão; a confirmação na lição informa esse comportamento.
- A explicação de kanji depende do foco explícito cadastrado na lição. Não há lookup externo nem inferência automática de etimologia ou leituras.
- Salvamento e progresso continuam locais ao navegador; a leitura em áudio usa a síntese `ja-JP` já existente.

### Sentence Mining no SRS — 02/12/2026

#### O que pensei

- A revisão de itens isolados não basta para praticar como vocabulário e gramática funcionam em frases. Como as lições já guardam exemplos japoneses junto de seus sentidos em português, esses exemplos podem alimentar uma revisão contextual sem inventar traduções.
- O estudante deve escolher quais frases quer levar para revisão. Isso mantém o SRS ligado ao que a pessoa encontrou interessante e evita colocar todo o curso na fila de uma vez.
- Traduções livres não devem ser avaliadas por comparação literal. A revisão pede uma resposta própria, revela o sentido editorial da lição e deixa a pessoa avaliar se recuperou a ideia principal antes de escolher uma das quatro notas do FSRS.
- Uma frase completa exige mais tempo que um cartão de kana ou palavra; por isso, introduzi uma frase nova por dia, separada das cotas existentes.

#### O que implementei

- Criei `src/modules/japanese/data/sentenceMining.ts`, que deriva cartões de exemplos gramaticais do currículo e mantém japonês, sentido e lição de origem. O ID usa a frase e a lição, então reordenar exemplos não troca silenciosamente um cartão já salvo.
- Na lição, cada exemplo mantém seu áudio e pode ser salvo individualmente. A seleção fica em `savedSentenceIds`, no progresso local do curso; progresso antigo continua legível sem migração.
- O plano SRS inclui frases salvas com limite de uma novidade diária, sem criar avaliação ou intervalo no momento do salvamento. Revisões vencidas continuam primeiro.
- A tela de revisão pede que a pessoa escreva o sentido, mostra o sentido cadastrado e o áudio, oferece autoavaliação da ideia principal e então libera “De novo”, “Difícil”, “Bom” e “Fácil”. A primeira nota real passa pelo `ts-fsrs`.
- As revisões entram no histórico como frases e alimentam leitura nas estatísticas. A tela de estatísticas conta frases acompanhadas à parte das palavras; a recomendação do dashboard também considera frases novas.
- Atualizei os READMEs da lição, revisão, aprendizagem e dados do curso. Ignorei `storybook-static` na configuração ESLint porque é saída gerada e contém regras embutidas que não estão instaladas no projeto.

#### Limites

- O significado é o que a equipe autora cadastrou no exemplo; a plataforma não interpreta nem corrige semanticamente a resposta livre.
- O áudio continua usando a síntese japonesa disponível no navegador.
- Seleções, cartões e revisões permanecem locais ao navegador e não sincronizam entre dispositivos.

### Cartões reais na página inicial — 07/12/2026

#### O que pensei

- A captura mostrava blocos vazios em todas as categorias. Ao conferir a implementação, vi que não era falha de carregamento: `HomePage.tsx` criava três retângulos decorativos fixos e não usava os destinos de navegação já cadastrados.
- `navigation` já é a fonte única para rótulo, rota, ícone e descrição dos módulos. Gerar a página a partir dela evita manter uma segunda lista manual que possa ficar desatualizada.
- Como esses cartões levam a páginas existentes, devem funcionar como links e ter título, contexto e foco de teclado, mantendo o visual e os tokens atuais.

#### O que implementei

- Substituí os placeholders por `ActionCard`s gerados a partir de cada grupo e página registrados em `src/navigation/pages.ts`.
- Cada cartão mostra o ícone, título e descrição do módulo e abre sua rota existente. Os grupos ganharam semântica de seção com título associado.
- Ajustei o grid da página inicial para preencher a largura no desktop e caber em uma coluna no mobile, preservando o componente e os tokens compartilhados.
- Verifiquei no navegador local que os sete destinos — cinco de Tech, um de Design e Japonês — aparecem como links acessíveis com suas descrições.

## Organização dos arquivos

- `src/modules/japanese/data/curriculum.ts` e `courseLessons.ts`: mapa de unidades e conteúdo das lições N5; veja [o README dos dados curriculares](./src/modules/japanese/data/README.md).
- `src/modules/japanese/data/kanaCourse.ts`: sequência de microlições de kana integrada às unidades N5.
- `src/modules/japanese/data/unitCheckpoints.ts`: questões formativas e recomendações de retomada das 10 unidades.
- `src/modules/japanese/learning/`: SRS, persistência, analytics, recomendação, preferências e tipos.
- `vitest.unit.config.ts` e o script `npm run test:unit`: testes unitários do fluxo de vocabulário, Sentence Mining e revisão.
- `src/modules/japanese/learning/courseProgress.ts`: avanço local das lições e de kana, migração do progresso anterior, conteúdo salvo para o SRS e retomadas de checkpoint.
- `src/modules/japanese/data/lessons.ts`: conteúdo-fonte da história “Uma manhã no caminho”, reutilizada no curso.
- `src/modules/japanese/audio/speech.ts`: fala japonesa via síntese do navegador.
- `src/pages/Japanese/JapanesePage/`: dashboard.
- `src/pages/Japanese/CoursePage/`: mapa navegável N5.
- `src/pages/Japanese/JapanesePracticePage/KanaCoursePanel.tsx`: lição guiada de kana e recuperação ativa; `KanaPanel` segue como treino livre.
- `src/pages/Japanese/CheckpointPage/`: perguntas formativas e retomada da unidade.
- `src/pages/Japanese/LessonPage/`: leitura e prática contextual.
- `src/pages/Japanese/ReviewPage/`: sessão SRS.
- `src/pages/Japanese/JapanesePracticePage/`: atividades da trilha paralela.
- `src/pages/Japanese/StatisticsPage/`: métricas derivadas do histórico.
- `src/pages/ProfileSettingsPage/`: preferências e acessibilidade.
- `src/components/JapaneseAudioButton/` e `src/components/Textarea/`: componentes reutilizáveis.
- Cada área da funcionalidade tem um `README.md` local com objetivo, decisões, arquivos alterados e limites.

## Persistência e limites atuais

O percurso N5 v1 está ligado à interface, mas precisa de revisão linguística e validação com iniciantes antes de ser tratado como currículo validado. O mapa não reivindica cobertura exaustiva de uma lista oficial de JLPT; N4–N1 continuam planejados. Consulte o [roadmap curricular](./ROADMAP_JAPONES.md) para as próximas etapas.

- `ultrahub-japanese-progress`: cartões SRS, revisões e atividades.
- `ultrahub-japanese-course-progress`: lições e etapas de kana concluídas, tentativas de kana, palavras e frases salvas para revisão SRS, rascunhos escritos e histórico de checkpoints salvos localmente.
- `ultrahub-japanese-preferences`: meta, áudio, apoio de leitura e acessibilidade.
- `ultrahub-japanese-sentences`: frases salvas na lição.
- `ultrahub-theme`: preferência de tema do UltraHub.

O N5 v1 contém 20 lições de idioma, 16 etapas de kana e 10 checkpoints formativos; a seleção de kanji não é apresentada como lista oficial completa. Os checkpoints têm uma pergunta por habilidade. A recomendação considera a tentativa mais recente de cada unidade e deixa de aparecer quando a lição indicada é aberta; isso registra início da retomada, não conclusão ou domínio. A prática de kana ainda precisa validar a progressão com iniciantes e não ensina nem verifica a ordem dos traços. A síntese de voz depende das vozes instaladas no navegador. Prática de pronúncia e escrita aberta não recebe nota automática. O progresso não sincroniza entre dispositivos.

## Verificação desta iteração

- `npm run test:unit`: 9 testes passaram, cobrindo palavras e frases salvas, elegibilidade no plano, cota diária de frases, leitura em kana, persistência, progresso antigo, histórico e analytics.
- `npm run lint`: passou. A configuração agora ignora `storybook-static`, artefato gerado que fazia o lint tentar aplicar regras ESLint ausentes em código empacotado.
- `npm run build`: typecheck e build concluídos sem erros. Permanecem o aviso de `__dirname` na configuração Vite e o aviso de bundle principal de 952,77 kB, acima do limite de 500 kB.
- `npm run build-storybook`: a compilação da iteração anterior concluiu; não foi refeita nesta mudança de Sentence Mining.
- `vitest run --project storybook`: a tentativa anterior não iniciou porque o executável Chromium do Playwright não está instalado. Nenhum teste de navegador foi executado; esta iteração foi coberta pelos 9 testes unitários.
