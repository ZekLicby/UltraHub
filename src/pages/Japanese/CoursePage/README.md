# Mapa da trilha N5

## Objetivo

Permitir que um iniciante veja o percurso, os objetivos de cada unidade, as lições concluídas e o próximo passo.

## O que foi implementado

- `CoursePage.tsx` apresenta as 10 unidades, 20 lições, 16 etapas de kana e 10 checkpoints do percurso N5.
- Cada unidade lista objetivos “consigo fazer”, resumo, estado e contagem de etapas concluídas.
- Hiragana e katakana aparecem em microlições com ordem progressiva: formas básicas, marcas sonoras, combinações, sons estrangeiros e ritmo. Essas etapas vêm antes das lições de idioma da unidade em que serão usadas.
- A prática guiada tem apresentação com áudio, traçado livre e recordação ativa por áudio. Cada sessão precisa de pelo menos 80% de acerto para registrar a etapa e liberar a próxima.
- O mapa mostra a próxima microlição de escrita, as etapas concluídas e as lições/checkpoints que ainda estão bloqueados.
- A navegação avança pelas etapas de escrita, lições e checkpoints em sequência; atividades concluídas podem ser reabertas.
- Cada unidade termina com um checkpoint obrigatório para seguir à próxima; qualquer tentativa completa libera o avanço, sem nota mínima.
- O mapa mostra se o checkpoint está pendente, concluído ou pode ser refeito, e resume o resultado mais recente.
- A ação principal leva à primeira lição ainda não concluída, ou informa a conclusão do percurso.
- Cada lição exige acerto no exercício de compreensão; uma resposta incorreta mostra explicação e permite tentar novamente antes de concluir.
- `CoursePage.module.css` usa os tokens existentes e reorganiza o conteúdo em coluna no mobile.

## Limites

O progresso curricular persiste localmente. Em instalações com progresso anterior, etapas de kana são consideradas concluídas quando a pessoa já tinha avançado em lições ou checkpoints daquela unidade. Concluir uma microlição registra estudo e um resultado local de prática, não domínio duradouro. O mapa mostra o curso N5 v1; N4–N1 ainda não têm lições nem diagnóstico de entrada.
