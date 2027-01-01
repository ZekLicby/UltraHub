# UltraHub

Hub de módulos de estudo que roda no navegador, sem backend. Cada módulo reúne prática sobre um assunto, em telas que funcionam no computador e no celular, com tema claro e escuro.

## Módulos

| Grupo | Módulo | O que oferece |
| --- | --- | --- |
| Tech | TypeScript, Node.js e POO | Quizzes com modos prontos ou personalizados |
| Tech | Prompting | Quiz para identificar tipos de prompt |
| Design | Heurísticas de Nielsen | Jogo com situações de interface e gabarito comentado |
| Línguas | Japonês | Trilhas N5 e N4 (o N4 é liberado ao concluir o N5), com 10 unidades, 20 lições e 10 checkpoints cada. Inclui revisão espaçada, estatísticas, prática paralela, treino de letras e palavras e [caderno de escrita com 140 palavras ilustradas](IMPLEMENTACAO_JOGO_ESCRITA_JAPONESA.md). O conteúdo aguarda revisão por pessoa proficiente. N3 a N1 estão planejados |
| Línguas | Turco | Estante de estudo do nível 1, com livros futuros desativados ("Em breve") e livros divididos em capítulos, status calculado a partir deles, filtro e reinício do progresso por livro e por estante; os capítulos 1 a 7 do livro de alfabeto e o capítulo 1 do livro de números (0 a 9) têm texto real (em revisão), com áudio de voz sintética do navegador em turco e sumário "Neste capítulo"; os exercícios e a prática vêm em breve |

## Pré-requisitos

- Node.js 24 ou superior
- npm

## Como rodar

```bash
npm install
npm run dev
```

O terminal mostra o endereço local do app.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Sobe o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão final em `dist/` |
| `npm run preview` | Serve localmente a versão gerada |

## Testes e qualidade

| Comando | O que faz |
| --- | --- |
| `npm run lint` | Analisa o código com ESLint |
| `npm test` | Roda os testes unitários e, em seguida, as stories |
| `npm run test:unit` | Roda os testes unitários de lógica |
| `npm run storybook` | Abre o Storybook em http://localhost:6006 |
| `npm run test:stories` | Roda as stories como testes no navegador |

Antes de rodar as stories como testes pela primeira vez, instale o navegador usado por elas:

```bash
npx playwright install chromium
```

No GitHub, o workflow [`ci.yml`](.github/workflows/ci.yml) roda lint, build e todos os testes em cada pull request e em cada push na `main` ou na `develop`.

## Tecnologias

- React 19, TypeScript e Vite
- React Router para as rotas
- Radix UI para popovers, diálogos e seções expansíveis
- lucide-react para os ícones
- ts-fsrs para o agendamento da revisão espaçada
- Storybook e Vitest para os testes

## Estrutura de pastas

```
src/
├── components/   componentes base reutilizáveis
├── layout/       cabeçalho, barra lateral e navegação
├── modules/      lógica e dados de cada módulo
├── navigation/   páginas, grupos e caminhos
├── pages/        telas
└── tokens/       cores, espaçamentos, fontes e larguras de tela
```

## Armazenamento dos dados

Progresso e preferências ficam apenas no `localStorage` do navegador. Não há conta nem sincronização entre dispositivos, e limpar os dados do navegador apaga o progresso.

## Como adicionar um módulo

1. Crie a tela inicial com o componente `ModuleHome`, que traz **Suas atividades** e **Estude e pratique**.
2. Siga o fluxo prática → partida → resultado.
3. Coloque a lógica e os dados em `src/modules/<modulo>/` e as telas em `src/pages/<Modulo>/`.
4. Registre as páginas em `src/navigation/pages.ts` e os elementos em `src/pages/pageElements.tsx`.

O módulo Japonês tem uma estrutura própria e **não deve ser usado como modelo**, inclusive para novas linguagens.

As regras detalhadas de código estão no [CLAUDE.md](CLAUDE.md).
