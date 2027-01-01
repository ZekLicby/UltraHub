# Dashboard de japonês

## Objetivo

Traduzir as pranchetas Dashboard Desktop e Dashboard Mobile de `untitled.pen` para a interface existente do UltraHub, conectando cada indicador ao progresso real do estudante.

## Decisões de implementação

- Reutilizar AppShell, botões, tags, barras de progresso, tipografia e tokens azuis existentes. O dashboard não cria uma paleta ou navegação paralela.
- Usar a recomendação explicável do motor de aprendizagem para a ação principal. Revisões vencidas têm prioridade; sem elas, o dashboard pode levar à lição associada ao erro mais recente de checkpoint que ainda não foi retomado. No começo do percurso, a próxima etapa pode ser a microlição de kana que prepara para os textos do N5.
- Mostrar os níveis JLPT conforme o registro curricular, com N5 e N4 disponíveis e N3–N1 planejados; não inventar porcentagens de domínio.
- Resumir escuta, leitura, fala e escrita usando eventos reais. Habilidades sem avaliações aparecem sem taxa de acerto.
- Preservar a trilha paralela de conversação guiada, shadowing/pronúncia, escrita e ditado.
- No mobile, priorizar a próxima atividade, meta, revisões, habilidades e práticas paralelas; a navegação compacta continua sendo responsabilidade do AppShell.

## O que foi feito

- `JapanesePage.tsx` organiza saudação, recomendação, meta diária, sequência, revisões, trilha JLPT, habilidades, atividades paralelas e histórico.
- Os níveis disponíveis abrem seus mapas curriculares; a ação principal continua a próxima etapa (kana, lição ou checkpoint) ou prioriza uma revisão vencida.
- `JapanesePage.module.css` reproduz a hierarquia das pranchetas desktop/mobile e adapta colunas e informação para telas estreitas.
- Os valores vêm de `buildJapaneseOverview`, `createJapaneseStudyPlan` e das preferências locais. Sem dados, a tela mantém estados vazios e não usa números de demonstração.
- A rota principal leva à recomendação atual, e a ação de revisão abre a sessão FSRS integrada ao AppShell. Ao abrir uma retomada de checkpoint, as questões relacionadas deixam de ser recomendadas, sem registrar domínio ou conclusão.
- A trilha JLPT se adapta à largura disponível dentro do painel. No celular, os cinco níveis continuam visíveis, o cartão de revisões abre a sessão e a atividade recente aparece no fim da página. O contador considera apenas revisões vencidas, mesmo quando há itens novos para estudar.
- Antes de concluir o N5, o botão do N4 permite consultar o mapa e indica o pré-requisito. Ao avançar, o N5 aparece como concluído. Os cenários em `JapaneseLayout.stories.tsx` cobrem os dois estados e conferem se o conteúdo cabe na largura disponível.

## Limites atuais

O progresso de estudo e o progresso curricular ficam no navegador, sem sincronização de conta. O N5 tem um percurso v1 de 10 unidades, 20 lições de idioma e 16 etapas de kana. O N4 tem um percurso inicial de 10 unidades, 20 lições e 10 checkpoints e é liberado após a conclusão do N5. Os dois níveis aguardam revisão por pessoa proficiente e validação com estudantes iniciantes. N3–N1 permanecem planejados, sem lições ou domínio simulados. A sequência reflete apenas dias com atividade registrada. A evolução curricular está detalhada nos [dados e decisões curriculares](../../../modules/japanese/data/README.md).
