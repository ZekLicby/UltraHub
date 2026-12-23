# Dashboard de japonês

## Objetivo

Traduzir as pranchetas Dashboard Desktop e Dashboard Mobile de `untitled.pen` para a interface existente do UltraHub, conectando cada indicador ao progresso real do estudante.

## Decisões de implementação

- Reutilizar AppShell, botões, tags, barras de progresso, tipografia e tokens azuis existentes. O dashboard não cria uma paleta ou navegação paralela.
- Usar a recomendação explicável do motor de aprendizagem para a ação principal. Revisões vencidas têm prioridade; sem elas, o dashboard pode levar à lição associada ao erro mais recente de checkpoint que ainda não foi retomado. No começo do percurso, a próxima etapa pode ser a microlição de kana que prepara para os textos do N5.
- Mostrar a trilha JLPT N5–N1, indicando N5 como atual e os níveis posteriores como próximos ou planejados, sem inventar porcentagens de domínio.
- Resumir escuta, leitura, fala e escrita usando eventos reais. Habilidades sem avaliações aparecem sem taxa de acerto.
- Preservar a trilha paralela de conversação guiada, shadowing/pronúncia, escrita e ditado.
- Oferecer acesso direto ao caderno de escrita em **Prática paralela**. Ao concluir uma sessão, a atividade aparece no histórico de escrita. O treino livre mantém a sequência do curso e o agendamento do SRS intactos.
- No mobile, priorizar a próxima atividade, meta, revisões, habilidades e práticas paralelas; a navegação compacta continua sendo responsabilidade do AppShell.

## O que foi feito

- `JapanesePage.tsx` organiza saudação, recomendação, meta diária, sequência, revisões, trilha JLPT, habilidades, atividades paralelas e histórico.
- O nível N5 abre o mapa curricular; a ação principal continua a próxima etapa (kana, lição ou checkpoint) ou prioriza uma revisão vencida.
- `JapanesePage.module.css` reproduz a hierarquia das pranchetas desktop/mobile e adapta colunas e informação para telas estreitas.
- Os valores vêm de `buildJapaneseOverview`, `createJapaneseStudyPlan` e das preferências locais. Sem dados, a tela mantém estados vazios e não usa números de demonstração.
- A rota principal leva à recomendação atual, e a ação de revisão abre a sessão FSRS integrada ao AppShell. Ao abrir uma retomada de checkpoint, as questões relacionadas deixam de ser recomendadas, sem registrar domínio ou conclusão.

## Limites atuais

O progresso de estudo e o progresso curricular ficam no navegador, sem sincronização de conta. O N5 tem um percurso v1 de 10 unidades, 20 lições de idioma e 16 etapas de kana; a revisão por estudante iniciante e por pessoa proficiente ainda está pendente. N4–N1 são etapas planejadas, sem lições ou domínio simulados. A sequência reflete apenas dias com atividade registrada.
