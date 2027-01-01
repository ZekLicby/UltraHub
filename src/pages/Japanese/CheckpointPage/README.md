# Checkpoints formativos por nível

## Objetivo

Fechar cada unidade com recuperação ativa e uma indicação prática de conteúdo para retomar.

## O que foi implementado

- `UnitCheckpointPage.tsx` apresenta três questões por unidade N5 ou N4: compreensão, vocabulário e gramática.
- A pessoa registra as três respostas antes de receber explicações e recomendações.
- Cada resultado fica associado à habilidade e à lição relacionada; os erros oferecem um atalho para revisar essa lição.
- A pergunta de compreensão da Unidade 7 verifica a direção descrita na lição; a da Unidade 9 verifica o dia alternativo combinado após o convite.
- Abrir uma sugestão registra as questões daquele grupo como retomada iniciada e navega diretamente para a lição. Depois disso, o dashboard não repete a mesma sugestão; refazer o checkpoint permite verificar a recuperação.
- Os checkpoints alimentam as métricas existentes de leitura, vocabulário e gramática.
- Depois de registrar uma tentativa, a próxima unidade é liberada sem nota de corte. É possível refazer o checkpoint; o histórico recente é mantido no armazenamento local.
- `UnitCheckpointPage.module.css` organiza o cabeçalho e o resultado conforme o espaço disponível. Em telas estreitas, a barra de progresso ocupa a largura da coluna e as opções de resposta têm pelo menos 44 px de altura.

## Decisões e limites

- O checkpoint é formativo: o resultado sugere retomadas e não certifica domínio.
- As questões são de múltipla escolha, com uma questão por habilidade, e as respostas são determinísticas.
- As recomendações vêm dos erros ainda não retomados da tentativa mais recente e apontam para a lição cadastrada no currículo. Abertura não significa conclusão da revisão nem domínio do conteúdo.
- O progresso e o histórico permanecem no navegador; não há sincronização entre dispositivos.
