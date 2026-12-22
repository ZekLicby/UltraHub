# Aprendizagem e revisão de japonês

## Objetivo

Manter o progresso curricular e as revisões SRS como fluxos relacionados, sem confundir “adicionado à fila” com “revisado” ou “dominado”.

## Vocabulário das lições no SRS

- `catalog.ts` combina o vocabulário geral com palavras presentes nas lições dos níveis curriculares disponíveis que ainda não tinham um cartão próprio. Os cartões curriculares novos mostram leitura em kana e aceitam a resposta em kana.
- `courseProgress.ts` guarda `savedVocabulary` junto do progresso da trilha. A leitura dos dados antigos trata esse campo ausente como uma lista vazia, sem exigir migração manual.
- Uma lição concluída continua liberando seu vocabulário automaticamente. A ação “Salvar para revisão SRS” acrescenta palavras de lições abertas à lista elegível; o plano as introduz respeitando a cota diária de novos cartões.
- `progress.ts` continua priorizando cartões vencidos e registra uma revisão somente depois que a pessoa responde e avalia a recordação.

## Frases completas das lições no SRS

- `data/sentenceMining.ts` transforma cada par de exemplo japonês/sentido português de `courseLessons.ts` em uma frase identificada e vinculada à lição de origem.
- Na lição, a pessoa escolhe explicitamente quais exemplos quer revisar. `courseProgress.ts` persiste os IDs em `savedSentenceIds`; progresso antigo continua válido sem migração manual.
- O plano introduz no máximo uma frase nova por dia, separada das cotas de kana e vocabulário. Frases não salvas não entram como conteúdo novo.
- A revisão pede que a pessoa escreva o sentido com as próprias palavras, revela o sentido já cadastrado e pergunta se a ideia principal foi recuperada. Só então libera as quatro avaliações do FSRS; não há comparação automática de tradução nem correção semântica por IA.
- A primeira avaliação real cria o cartão e o histórico da frase. O analytics agrega essa revisão à habilidade de leitura e conta frases acompanhadas separadamente de palavras.

## Limites

- O salvamento é local ao navegador e não sincroniza entre dispositivos.
- Uma palavra salva pode aguardar a cota de novos cartões antes de aparecer numa sessão.
- Leituras e significados são reaproveitados do conteúdo autoral das lições; a interface não consulta um dicionário externo.

## Testes unitários

Execute `npm run test:unit` para verificar elegibilidade e persistência de palavras e frases, criação de revisões, cotas diárias, analytics, recuperação de leitura em kana, compatibilidade com progresso antigo e rejeição de conteúdo fora do currículo. O projeto mantém a configuração Vitest original separada para os testes de componentes via Storybook.
