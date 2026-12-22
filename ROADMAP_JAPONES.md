# Roadmap — Currículo de japonês

**Projeto:** UltraHub  
**Atualizado:** 02/12/2026  
**Prioridade atual:** validar N5 e N4 v1; depois expandir o percurso de forma sequencial

Este documento distingue conteúdo planejado de conteúdo que já pode ser estudado. Ter um caminho disponível não significa domínio do idioma nem cobertura exaustiva do exame.

## Situação atual

- O N5 tem 10 unidades e 20 lições em sequência, com objetivos, explicações, contexto, compreensão, produção e prática oral.
- Cada unidade tem um checkpoint formativo de três perguntas para compreensão, vocabulário e gramática; erros ficam associados a habilidades e sugerem uma lição de retomada.
- A trilha N5 tem mapa navegável, progresso local, acesso sequencial e possibilidade de rever lições concluídas.
- A trilha N5 agora distribui 16 microlições de hiragana/katakana pelas unidades 1–9. Inclui grupos básicos, marcas sonoras, combinações, sons estrangeiros e ritmo, com áudio, traçado livre e recuperação ativa antes das lições que usam essas formas.
- Uma segunda revisão editorial interna alinhou a lição sobre `か`, o passado negativo, instruções de direção e respostas de disponibilidade com os objetivos e checkpoints correspondentes. A prática de kana deixou de ser apenas um atalho paralelo: agora tem progresso curricular e faz parte da ordem das unidades.
- O SRS continua priorizando cartões vencidos; cartões novos de vocabulário passam a ser elegíveis depois de a palavra aparecer em uma lição concluída.
- A pessoa pode salvar exemplos completos das lições para Sentence Mining no SRS. A revisão pede produção do sentido e autoavaliação antes das notas FSRS, com limite de uma frase nova por dia.
- O N4 v1 tem 10 unidades, 20 lições e 10 checkpoints formativos. É liberado após a conclusão do N5 e distribui gramática em contextos de experiências, planos, possibilidades, razões, regras, favores, mudanças, condições e opiniões.
- N3–N1 continuam planejados, sem lições disponíveis. O N1 é rotulado como “Proficiência avançada”, não como fluência garantida.
- Revisão por uma pessoa proficiente e validação com estudantes iniciantes ainda estão pendentes.

## Iniciativa: trilha progressiva para iniciantes

### Resultado esperado

Uma pessoa iniciante deve conseguir identificar o que está aprendendo, por que aquilo importa, como praticar e qual é o próximo passo. A progressão deve desenvolver compreensão e produção, com revisões espaçadas ao longo do curso.

O JLPT organiza parte do conteúdo e da preparação para o exame; a trilha paralela desenvolve fala, escrita e interação. O JLPT descreve o N5 em termos de expressões e frases típicas em hiragana, katakana e kanji básico, além de conversas curtas e lentas sobre temas familiares. O exame não avalia diretamente conversação ou composição. [JLPT — níveis N1–N5](https://www.jlpt.jp/sp/e/about/levelsummary.html) · [JLPT — características do exame](https://www.jlpt.jp/sp/e/about/points.html)

### Entregas

#### 1. Mapear o currículo e os resultados de aprendizagem — v1 implementada; revisão pendente

- A sequência N5, os pré-requisitos e os objetivos “consigo fazer” estão em `src/modules/japanese/data/curriculum.ts`.
- A proposta organiza sons/kana, apresentações, objetos/números, rotina, alimentação, família/localização, transporte, lazer/passado, planos e integração.
- Falta revisar cobertura por habilidade e validar a ordem com uma pessoa proficiente e estudantes iniciantes.

#### 2. Definir o modelo de curso — implementado para o percurso v1

- `curriculum.ts` define unidades e lições associadas; `courseLessons.ts` guarda os conteúdos fora da interface.
- Cada lição tem input, tradução de apoio, vocabulário em frases, explicação, exemplos, questão com feedback, produção aberta e prática oral.
- `courseProgress.ts` salva conclusão e respostas localmente e libera vocabulário estudado para o SRS.

#### 3. Criar o piloto N5 e completar o primeiro percurso — v1 implementada

- O piloto de apresentação pessoal faz parte de um percurso N5 com 20 lições autorais, duas por unidade.
- O material traz perguntas de compreensão, feedback explicativo, exemplos de produção e atividades de fala.
- As respostas abertas são autoavaliadas; ainda não há correção linguística automática.

#### 4. Construir navegação e progresso — implementado para N5

- `CoursePage` mostra objetivos, etapas, lições, checkpoints e a próxima atividade.
- `LessonPage` abre conteúdo por ID, registra estudo e permite rever lições concluídas; ao fim de cada unidade, leva ao checkpoint correspondente.
- O checkpoint guarda três respostas por habilidade e recomenda a lição associada a cada erro. Registrar a tentativa libera a próxima unidade sem nota mínima.
- O progresso diferencia lição concluída de retenção verificada por revisão posterior.
- O dashboard abre o mapa N5; a ação principal continua uma lição ou prioriza uma revisão vencida.

#### 5. Validar e consolidar o N5 — próxima etapa

- Revisar japonês, explicações e exemplos com pessoa proficiente; a revisão editorial interna foi feita, mas ainda não substitui essa validação linguística.
- Observar estudantes iniciantes e ajustar instruções, ritmo, pré-requisitos e feedback.
- Validar as 16 etapas de kana com iniciantes, incluindo seu tamanho, feedback, critério de 80% e a transição entre grupos básicos, katakana, marcas sonoras, combinações e ritmo.
- Avaliar se a etapa visual precisa de demonstração de ordem dos traços; o quadro atual permite traçar e comparar, mas não orienta nem corrige a sequência de traços.
- Expandir a seleção de kanji e palavras conforme a cobertura necessária, sem apresentar listas internas como listas oficiais do JLPT.
- Avaliar áudio nativo, feedback de fala e produção escrita antes de afirmar avaliação automática.
- Revisar também a progressão e os exemplos do N4 v1 antes de tratá-lo como conteúdo curricular validado.

#### 6. Expandir para N4–N1 e a trilha de comunicação — N4 v1 implementado; N3–N1 planejados

- Definir e revisar cada currículo antes de apresentá-lo como conteúdo validado. O N4 v1 já pode ser estudado no app, mas segue pendente de revisão linguística e observação de iniciantes.
- Ao abrir cada nível, criar um diagnóstico curto de hiragana/katakana que recomende somente grupos com baixo desempenho; não repetir as lições básicas inteiras se o estudante já as recupera com segurança.
- Introduzir kanji e combinações adicionais em palavras, frases e tarefas adequadas ao nível, com apoio contextual e sem inferir fluência a partir do JLPT.
- Fazer conversação, pronúncia e escrita avançarem junto com vocabulário, gramática e compreensão.
- Descrever proficiência por tarefas e habilidades; não inferir fluência apenas do nível JLPT.

## Critérios de conclusão da iniciativa

- A pessoa consegue ver em que unidade está, o que vai aprender e como chegar à próxima.
- Toda unidade combina contexto, explicação, prática, recuperação ativa, produção e revisão.
- Toda unidade termina com um checkpoint que registra a tentativa e indica uma retomada específica quando houver erro.
- Exercícios apresentam feedback que explica a resposta e encaminha a retomada quando necessário.
- O progresso distingue exposição ao conteúdo de retenção verificada em revisões posteriores.
- O dashboard só apresenta como disponível o conteúdo que existe e pode ser estudado.
- Métricas de fala e escrita não são inventadas quando não há avaliação correspondente.

## Referências pedagógicas

- [Irodori — sumário do nível Starter A1](https://www.irodori.jpf.go.jp/assets/data/starter/pdf/X_contents_en.pdf) e [abordagem](https://www.irodori.jpf.go.jp/en/about.html): exemplos de organização por tarefas comunicativas, áudio e situações cotidianas. A1 não é tratado como equivalente a N5 e o material não é reproduzido.
- [Conselho da Europa — planejamento de cursos no CEFR](https://www.coe.int/en/web/common-european-framework-reference-languages/course-planning): descreve o uso de descritores para alinhar planejamento, ensino e avaliação.

## Documentação relacionada

- [Dados e decisões curriculares](./src/modules/japanese/data/README.md)
- [Mapa da trilha N5](./src/pages/Japanese/CoursePage/README.md)
- [Lições e compreensão](./src/pages/Japanese/LessonPage/README.md)
- [Histórico de implementação do design](./IMPLEMENTACAO_PLATAFORMA_JAPONES.md)
