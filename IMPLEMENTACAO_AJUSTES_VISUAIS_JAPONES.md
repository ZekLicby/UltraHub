# Ajustes visuais do módulo de japonês

## Problemas reproduzidos

No painel, os cartões N3 a N1 ultrapassavam a coluna em 26 px. A largura de 100% se somava à borda e ao espaçamento interno. A mesma conta afetava o resumo da trilha e o cartão da revisão. No celular, o painel escondia a trilha e a atividade recente, e o contador de pendências incluía palavras novas.

## Decisões

A barra lateral altera o espaço disponível mesmo sem mudar a largura da janela. Por isso, cada seção usa a largura da própria coluna para reorganizar o conteúdo. Os estilos ficam nos CSS Modules das páginas e usam os tokens do UltraHub. As consultas de contêiner dependem de navegadores modernos. Uma biblioteca como `react-use-measure` também permitiria medir cada coluna, mas exigiria uma dependência e atualizações de estado para um ajuste de apresentação.

Os estados da trilha e as pendências vêm das funções do curso e da revisão espaçada. A correção preserva os dados locais, os critérios para avançar e os intervalos de revisão.

## Mudanças

- O painel mostra os cinco níveis sem sobreposição, mantém a atividade recente no celular e abre a revisão pelo resumo de pendências.
- O N4 informa o pré-requisito enquanto o N5 está em andamento. Ao concluir o N5, o painel indica a mudança de etapa.
- O mapa, o checkpoint e a revisão incluem bordas e espaçamentos na largura disponível. As quatro avaliações se reorganizam em telas estreitas.
- A aula de kana tem um único retorno à trilha. A grade reserva espaço para o caractere e o áudio conforme o tamanho do texto.

## Como conferir

1. Abrir `/languages/japanese` em uma sessão sem progresso. Conferir os cinco níveis, o estado **Após o N5** e **Revisões em dia**.
2. Consultar o mapa N4, voltar ao N5 e abrir a primeira aula de kana. Conferir o retorno único e os botões de áudio.
3. Abrir a revisão com texto de 18 px e revelar a resposta. Conferir se as quatro avaliações cabem na tela.
4. Executar `npm run lint`, `npm run build` e `npm test`. Os cinco cenários de `JapaneseLayout.stories.tsx` também cobrem o checkpoint e a liberação do N4 com progresso simulado.

A inspeção visual usou larguras de 320, 390, 768, 1100 e 1494 px no navegador, com temas claro e escuro. A revisão linguística do currículo continua a cargo da equipe.
