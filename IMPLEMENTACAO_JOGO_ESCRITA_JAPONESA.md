# Minigame de japonês — Caderno de escrita

## Como experimentar

Abra **Japonês → Prática paralela → Caderno de escrita**. A mesma tela está em **Prática → Escrita** e na rota `/languages/japanese/practice/writing-game`.

1. Em **Partes do corpo**, observe a cabeça e escreva あ, た e ま, um caractere em cada quadro. Use o botão de reprodução para seguir os traços. **Concluir** leva à próxima palavra pendente.
2. Em **め**, alterne para **Kanji** e reproduza os cinco traços de 目. Volte para **Kana** para conferir o que escreveu antes.
3. Para treinar sem modelo, escolha **Temas → Animais** e **De memória**. A primeira figura é um cachorro. Escreva いぬ nos dois quadros ou escolha **Digitar** para responder com いぬ ou 犬.
4. Abra **Frase** após responder. Observe onde aparece 犬 em 「公園で犬と走ります。」 e ouça a frase completa. Marque se lembrou ou quer revisar.
5. No fim da sessão, refaça as palavras marcadas, repita o tema ou avance ao próximo. O seletor também oferece **Misturar temas**, com 14 palavras sorteadas sem repetição.

## Decisões de produto

Ao rever o [vídeo de referência](https://www.instagram.com/reel/Dgxn07OuNBf/), identifiquei duas ações importantes para quem está começando. A pessoa acompanha o modelo de cada kana ao lado da imagem e pode trocar a leitura pela forma em kanji. A versão anterior tinha um quadro único e três pistas, o que dificultava observar as proporções e a ordem dos traços.

O treino guiado agora abre o caderno. A primeira sequência é あたま, かみ, め e はな. Mantive o treino **De memória** para que o aluno também tente recuperar a palavra olhando apenas a figura. A pista em português é opcional, e a leitura em romaji só aparece em **Frase** se a preferência de apoio temporário estiver ativa. O layout usa os componentes e os azuis do UltraHub.

O catálogo traz 140 palavras em dez temas de 14 itens. São partes do corpo, animais, comidas e bebidas, frutas e legumes, natureza, casa e objetos, cidade e transporte, roupas e acessórios, escola e estudo, esportes e lazer. Cada ficha associa imagem, leitura, significado e uma frase traduzida. Das 140 palavras, 101 têm uma grafia alternativa com kanji. O treino é livre e independente do nível JLPT.

## Como funciona

- `src/modules/japanese/data/writingVocabulary.ts` define os temas. Cada ilustração tem um identificador próprio para separar palavras de leitura idêntica, como はな em 鼻 e 花.
- `src/pages/Japanese/WritingGamePage/Workbook.tsx` organiza as fichas e o progresso. O menu de ajustes aplica kana, kanji quando disponível ou visibilidade dos modelos a todo o caderno. Alterar tema ou modo durante uma tentativa pede confirmação.
- `WordSheet.tsx` separa a tinta da leitura e da grafia com kanji. É possível ampliar, desfazer um traço, limpar a forma atual, comparar com o modelo e praticar no papel. A ilustração fica ao lado dos quadros nas telas largas e junto ao título no celular.
- `WritingCell.tsx` desenha os traços em coordenadas SVG com Pointer Events para mouse, toque e caneta. A demonstração segue a ordem dos caminhos, destaca o traço atual e respeita a preferência de movimento reduzido. Tocar sem desenhar não preenche o quadro.
- `src/modules/japanese/game/writingGame.ts` cuida do sorteio, da próxima ficha, da conferência de texto e do registro de uma atividade de escrita ao terminar. O texto aceita kana ou a grafia cadastrada, normaliza largura de caracteres e ignora espaços.
- O histórico local recebe tema, modo e duração, sem uma nota artificial. Desenhos, texto digitado e a seleção de palavras para refazer ficam na sessão aberta. Sair ou recarregar a página encerra a tentativa em andamento. O agendamento do SRS e a trilha curricular continuam independentes.

## Escolhas técnicas e fontes

Usei SVG e Pointer Events porque as linhas de referência, a tinta e a animação compartilham as mesmas coordenadas. Uma biblioteca como `react-sketch-canvas` oferece ferramentas prontas de desenho e exportação. Aqui ainda seria necessário integrar a sequência de cada caractere e os quadros individuais. A implementação local exige manter o tratamento de ponteiro, cancelamento e redimensionamento, mas dispensa uma nova dependência.

Os 226 diagramas vêm do [KanjiVG](https://kanjivg.tagaini.net/), de Ulrich Apel, sob [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Os caminhos preservam a sequência original dos SVGs. As 140 imagens vêm de [Fluent Emoji](https://github.com/microsoft/fluentui-emoji), da Microsoft, sob licença MIT. Os arquivos de dados e [créditos](src/modules/japanese/data/writing/credits.txt) acompanham o projeto. A rota carrega o caderno e seus recursos sob demanda.

### Atualização opcional dos recursos

Os arquivos necessários já estão no repositório. Para incluir imagens ou caracteres novos, edite o vocabulário e use a pasta `kanji` da [versão r20260714 do KanjiVG](https://github.com/KanjiVG/kanjivg/releases/tag/r20260714) e o `icons.json` do pacote `@iconify-json/fluent-emoji-flat@1.2.6`. Execute com Node 24 ou superior, substituindo os caminhos pelos arquivos locais.

```sh
node scripts/import-writing-assets.mjs caminho/kanji caminho/icons.json
```

O script gera `illustrations.svg` e `kanjivg.json` a partir dos itens usados. Atualize os créditos se mudar as versões das fontes.

## Limites e verificação

Preencher os quadros permite avançar. A caligrafia e a ordem executada são conferidas pelo estudante. A comparação automática vale apenas para o texto digitado. A voz japonesa depende da síntese `ja-JP` disponível no navegador. O vocabulário e os exemplos ainda precisam de revisão pedagógica por uma pessoa proficiente.

Os testes unitários verificam cobertura dos desenhos e traços, exemplos, sorteio, respostas e registro no histórico. As histórias do Storybook exercitam a troca de forma, o traçado, a recuperação pela imagem e a repetição das palavras marcadas. A checagem manual em navegador incluiu desenho com mouse e larguras de 320, 390 e 768 px. Caneta e toque em aparelhos físicos ainda precisam de validação.

| Verificação | Resultado |
| --- | --- |
| `npm run lint` | Passou |
| `npm run build` | Passou. O Vite manteve os avisos sobre `__dirname` e tamanho do pacote principal |
| `npm test` | 87 testes unitários e 248 testes de interface passaram. O Storybook manteve o aviso de ausência de arquivos MDX |

## Integração com a trilha N4

O caderno foi reaplicado sobre a `develop` que já contém o N4. O teste do painel verifica os acessos ao N5, ao N4 e ao caderno na mesma tela. A grade móvel mantém o tamanho dos quadros quando a última linha tem menos caracteres. A ampliação organiza um quadro por linha.
