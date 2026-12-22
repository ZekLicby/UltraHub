# Implementação N4 — currículo progressivo

**Branch:** `feat/japanese-n4-curriculum`
**Objetivo:** acrescentar um percurso N4 estudável depois do N5 e manter cada nível revisável em uma branch focada.

## Decisões pedagógicas

- A sequência usa 10 unidades e 20 lições para manter uma estrutura familiar a quem concluiu o N5. Cada unidade traz objetivos observáveis, pré-requisitos, foco de escrita, gramática, vocabulário, kanji em contexto e habilidades praticadas.
- O N4 começa depois do checkpoint final N5. Como hiragana e katakana já foram introduzidos no N5, o percurso N4 os retoma em palavras e textos, sem repetir o ensino inicial de todos os grupos.
- As unidades avançam de experiências e rotinas para planos, possibilidade, razões, regras, pedidos, mudanças, condições, opiniões e informações relatadas. Os checkpoints pedem compreensão, vocabulário e gramática ao final de cada unidade.
- Kanji aparecem em palavras e frases. Componentes e mnemônicos são apresentados como apoios de memória, sem alegar etimologia quando a associação for apenas visual.
- O JLPT descreve o N4 em termos de leitura de textos sobre temas familiares com vocabulário e kanji básicos, além de compreensão geral de conversas cotidianas faladas lentamente. O JLPT não fornece uma sequência pedagógica oficial, então o conteúdo é uma proposta interna orientada a essas habilidades. [JLPT — descrição dos níveis](https://www.jlpt.jp/sp/e/about/levelsummary.html)
- Materiais oficiais Irodori Elementary 1 e 2 apresentam atividades comunicativas de nível A2. Servem como referência de organização por tarefas, e A2 não é tratado como equivalente ao N4. [Irodori Elementary 1](https://www.irodori.jpf.go.jp/en/elementary01/pdf.html) · [Irodori Elementary 2](https://www.irodori.jpf.go.jp/en/elementary02/pdf.html)

## O que foi implementado

- Um registro de níveis que marca N5 e N4 como disponíveis e mantém N3, N2 e N1 planejados.
- Um percurso N4 com 10 unidades, 20 lições autorais, 10 checkpoints formativos e pré-requisitos em sequência.
- Páginas de curso e checkpoint compatíveis com vários níveis, com rotas específicas como `/languages/japanese/course/n4`.
- Desbloqueio do N4 após todas as unidades e checkpoints N5. O progresso continua salvo no formato local existente.
- A inclusão do vocabulário e das frases N4 nos catálogos que derivam conteúdo das lições, incluindo revisão SRS e Sentence Mining.
- Navegação no dashboard entre N5 e N4. N3–N1 são identificados como planejados e não recebem conteúdo simulado.
- Testes de estrutura do N4, cobertura de checkpoints e desbloqueio por conclusão do N5.

## Arquivos principais

- `src/modules/japanese/data/curriculumLevels.ts`
- `src/modules/japanese/data/curriculumN4.ts`
- `src/modules/japanese/data/courseLessonsN4.ts`
- `src/modules/japanese/data/unitCheckpointsN4.ts`
- `src/modules/japanese/learning/courseProgress.ts`
- `src/pages/Japanese/CoursePage/CoursePage.tsx`
- `src/pages/Japanese/CheckpointPage/UnitCheckpointPage.tsx`
- `src/pages/Japanese/LessonPage/LessonPage.tsx`
- `src/navigation/pages.ts`

## Verificação

- `npm run build` passou.
- `npm run test:unit` passou com 14 testes em 4 arquivos.
- `npm run lint` passou.
- O build ainda emite avisos existentes do Vite sobre `__dirname` na configuração e o tamanho do bundle JavaScript acima de 500 kB.

## Limites e próximas etapas

- As lições são uma primeira edição autoral. A sequência não representa uma lista oficial de gramática, vocabulário ou kanji do JLPT.
- Revisão linguística por pessoa proficiente e teste com estudantes iniciantes continuam pendentes para N5 e N4.
- O diagnóstico adaptativo de hiragana/katakana na entrada de níveis posteriores ainda não foi implementado. N4 parte do progresso de kana do N5.
- N3, N2 e N1 serão desenvolvidos em branches próprias, cada uma partindo do nível anterior para que a comparação de cada PR mostre somente a etapa correspondente.
