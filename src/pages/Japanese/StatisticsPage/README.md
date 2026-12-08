# Estatísticas de aprendizagem

## Objetivo

Reproduzir a prancheta de Estatísticas de `untitled.pen` com indicadores legíveis, evolução semanal, distribuição por habilidade e atividade recente.

## Decisões de implementação

- Exibir tempo e recordação autoavaliada em revisões no período de 30 dias para dar contexto temporal aos números.
- Desenhar os últimos sete dias com barras simples, derivadas dos minutos efetivamente registrados.
- Agrupar eventos em escuta, leitura, fala e escrita sem inferir competência que o sistema não mede.
- Tratar vocabulário como itens acompanhados no SRS, não como nível de proficiência ou número de palavras dominadas.
- Mostrar placeholder e estado vazio quando não há dados suficientes.

## O que foi feito

- `StatisticsPage.tsx` apresenta tempo de estudo, sequência, vocabulário acompanhado, taxa de revisão, gráfico semanal, habilidades e histórico recente.
- `analytics.ts` calcula minutos e taxa de acerto nos últimos 30 dias; os dados continuam derivados do armazenamento já existente.
- `StatisticsPage.module.css` organiza cartões e gráficos responsivos com os tokens do UltraHub.

## Limites atuais

O histórico é local ao navegador. Minutos representam duração registrada pelas atividades e não tempo presumido de uso. Itens antigos sem eventos de duração podem contribuir para contagem/acerto sem alterar o tempo.
