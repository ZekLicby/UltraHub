# Lição de japonês

## Objetivo

Apresentar uma etapa do curso de forma compreensível: contexto antes de tradução, explicação, prática de recuperação e produção.

## O que foi implementado

- `LessonPage.tsx` carrega lições pelo ID, mostra posição e objetivo e retorna à trilha correspondente ao nível da lição.
- O input japonês tem áudio, tradução sob demanda e vocabulário nas frases da própria lição.
- Cada item de vocabulário pode ser expandido sem sair da lição. A consulta reúne leitura em kana, significado na frase, áudio do exemplo e notas de kanji vinculadas à lição quando existem.
- A pessoa pode salvar uma palavra para a fila SRS. A ação marca o vocábulo como elegível, mas não simula uma revisão nem registra uma resposta; a fila mantém o limite diário de novos cartões.
- Na primeira lição, um guia de leitura destaca kana de etapas já praticadas, apresenta `あさ` com áudio e deixa claro que o restante do diálogo pode ser compreendido pelo som e pelo contexto enquanto os caracteres são ensinados gradualmente.
- A gramática é explicada em português com exemplos contextualizados e áudio.
- Exemplos gramaticais podem ser salvos individualmente como frases completas no SRS. A frase mantém o áudio e o sentido da lição de origem; salvar não cria cartão nem registra uma tentativa.
- Uma pergunta de compreensão oferece feedback explicativo.
- Uma resposta incorreta explica o ponto e permite nova tentativa; a lição só pode ser concluída após uma resposta correta.
- A produção aberta pede uma tentativa antes de mostrar uma resposta modelo e critérios de autoavaliação.
- A resposta escrita fica salva localmente enquanto a pessoa digita e pode ser retomada ao reabrir a lição.
- A prática oral oferece uma tarefa guiada e síntese de fala `ja-JP`; não afirma avaliar pronúncia automaticamente.
- O estudo inicial de hiragana/katakana acontece em microlições curriculares antes dos textos que usam os grupos. Esta tela retoma o fluxo depois das etapas de escrita; lições selecionadas mostram componentes e mnemônicos de kanji, distinguindo memória de etimologia.
- As lições N5 revisadas incluem a explicação de `か` antes do checkpoint, instruções simples de direção, o contraste `ました／ませんでした` e uma resposta para indicar disponibilidade ao receber convite.
- Concluir a lição salva progresso curricular e atividade de estudo; a resposta aberta é salva como rascunho e, quando concluída, também pode ser incluída em `ultrahub-japanese-sentences`.
- `LessonPage.module.css` mantém o design system do app e adapta os blocos para mobile.
- A sequência N5 intercala etapas de kana, lições de idioma e checkpoint. Ao concluir uma lição, o fluxo segue para o próximo conteúdo ainda pendente.

## Decisões e limites

- Respostas abertas não recebem correção automática; a pessoa compara sua produção com um exemplo.
- O progresso é local e sequencial. Reabrir uma lição não altera sua conclusão nem representa avaliação de retenção.
- O detalhe de kanji depende dos focos cadastrados naquela lição. Quando não há associação explícita, a interface informa a ausência de nota em vez de inventar componentes ou leituras.
- Palavras salvas ficam no progresso local do curso e podem entrar na fila conforme a cota diária; salvar não garante que o cartão apareça imediatamente na próxima tela de revisão.
- Frases salvas são opt-in e entram com limite de uma frase nova por dia, independente das cotas de palavras e kana.
- O N5 v1 tem 20 lições de idioma e 16 etapas curriculares de kana. O N4 v1 tem 20 lições organizadas em 10 unidades. Os dois percursos ainda precisam de revisão linguística proficiente e validação de uso com iniciantes.
