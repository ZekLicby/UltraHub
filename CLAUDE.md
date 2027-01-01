# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

Node.js 24 ou superior (exigência do `ts-fsrs` v6).

- `npm run dev` · `npm run build` (inclui typecheck; só os tipos: `npx tsc -b`) · `npm run lint`
- `npm test` — unitários + stories; rode após mudar telas
- `npm run test:unit` — testes de lógica e proteções do projeto (`src/**/*.test.ts`, `scripts/**/*.test.ts`)
- `npm run storybook` — http://localhost:6006
- `npm run test:stories -- [arquivo]` — stories como testes (cada story com `play` é um teste)
- Use os scripts do `npm` em vez de `npx vitest`: no Windows, caminho iniciado em `c:` minúsculo quebra o Vitest, e `scripts/run-vitest.mjs` corrige isso.

## Arquitetura

Hub de módulos de estudo em React 19 + TypeScript + Vite, sem backend. Rotas em `src/AppRoutes.tsx`; lógica e dados em `src/modules/`, telas em `src/pages/<Modulo>/<Nome>/`, tokens em `src/tokens/`, componentes em `src/components/`.

`docs/` é referência local, fora do git (débito técnico, histórias e refinamentos). O usuário tem pouca bagagem técnica: refinamentos explicam os termos e terminam com tabela de decisões. `heuristicasNielsen`, `learnJP` e `pooGame` são os projetos HTML/CSS/JS de origem dos módulos; também ignorados pelo git, não os adicione.

### Tokens de design (`src/tokens/`)

**Use sempre os tokens** (cores, `spacing`, `fontSizes`, `breakpoints`/`mediaQueries`), nunca valores soltos, em componentes, stories e CSS-in-JS. Importe de `src/tokens`.

- **1rem = 10px** (`:root { font-size: 62.5% }`).
- Variáveis CSS geradas por `injectTokens()` (`main.tsx` e `.storybook/preview.tsx`); tema escuro pelo sistema ou `data-theme` no `<html>`.
- Variáveis CSS não funcionam em `@media`.

### Componentes (`src/components/`)

Uma pasta por componente (`.tsx`, `.module.css` se preciso, `.stories.tsx`), exportado em `index.ts`; consulte-o para a lista. `Box` renderiza `<section>` (ou o da prop `as`) e não tem props de layout: estilo via `style`/CSS Module.

### Layout e navegação

- `src/layout/` segue o padrão de `components/`; `AppShell` é a rota de layout. Sidebar recolhida não renderiza textos (só ícones com `aria-label`).
- Até 1024px (`mediaQueries.compact`), a `Sidebar` dá lugar à `BottomNav` + `MobileMenu`; itens novos da barra entram em `BottomNav.tsx`.
- `src/navigation/pages.ts` é a fonte única de páginas, grupos e caminhos (rota e título derivam dali); o elemento de cada página vai em `src/pages/pageElements.tsx`.
- `/profile` (preferências): a lógica está em `modules/japanese/learning/preferences.ts`, mas tema, texto, contraste e movimento valem para o app inteiro.
- Produção precisa de SPA fallback para `index.html`.
- Ícones: `lucide-react`; popovers, diálogos e expansíveis: Radix. Conteúdo em portal se consulta com `screen` no `play`.

## Módulos

### Novos módulos de linguagem (regra importante)

**Não use o módulo Japonês como modelo.** Ele ainda não é um padrão do projeto. Até ser padronizado, toda linguagem nova segue a base dos outros módulos:

- Tela inicial `ModuleHome`, com **Suas atividades** e **Estude e pratique** (o que não existir aparece "Em breve", via `practiceDisabled`).
- Fluxo `/practice` → `/game` (imersiva) → `/result`.
- `modules/<modulo>/` com `data/` e `game/` (`reducer.ts` + Provider/Context).
- Não replique painel, trilha, SRS, checkpoints ou áudio sem pedido explícito.

### Heurísticas, Quizzes de Tech e Prompting

Seguem o fluxo acima; `/game` é tela cheia e há story do fluxo completo em `*Game.stories.tsx`.

- **Heurísticas** (`/design/heuristics`, `modules/heuristics/`): 10 heurísticas, 40 perguntas e 40 mockups sobre `WindowFrame`. Certo/errado só no gabarito; dá para voltar e trocar respostas.
- **Quizzes** (`/tech/<categoria>`: TypeScript, Node.js, POO; `modules/codeQuest/`, telas em `pages/Quiz/`): um só código, parametrizado por `category`; 60 perguntas por categoria. Sem sessão da categoria, `/game` e `/result` redirecionam ao `/practice`.
- **Prompting** (`/tech/prompting`, `modules/prompting/`): 40 perguntas, 2 por tipo de prompt; sem modos nem dificuldade; reaproveita utilitários do `codeQuest`. Enunciado, exemplo e dica não podem citar o nome do tipo da resposta.

### Japonês (`/languages/japanese`)

Painel, trilhas N5 (kana → lições → checkpoint) e N4 (lições → checkpoint, liberada ao concluir o N5), revisão SRS (FSRS), estatísticas, prática paralela e treino livre de letras/palavras.

- **Antes de alterar**, leia o `README.md` da área e atualize-o junto. Design: `untitled.pen` (só via Pencil), com os tokens do projeto.
- **Código**: `modules/japanese/` (`data/` currículo, `game/` treino livre, `learning/` SRS e progresso, `audio/`).
- **Regras**: kana exige 80%; checkpoint não tem nota mínima; lição exige acertar a compreensão. Revisões vencidas vêm primeiro; novos por dia: 5 hiraganas, 5 palavras, 1 frase.
- **Níveis**: `data/curriculumLevels.ts` registra quais estão disponíveis ou planejados; o conteúdo de um nível novo fica em arquivos próprios, como os `*N4.ts`.
- **Honestidade**: N3–N1 são só planejados; não invente progresso nem dados; não apresente voz sintética, gravação local ou roteiro como áudio nativo, correção automática ou IA.
- **Currículo**: cada unidade combina contexto, explicação, prática, recuperação ativa, produção e revisão, e termina num checkpoint que indica o que retomar. Concluir conteúdo não é prova de retenção; listas internas não são listas oficiais do JLPT, e nível JLPT não significa fluência.
- **Estado**: N5 e N4 ainda não foram revisados por pessoa proficiente nem validados com estudantes, e o N4 ainda não tem o diagnóstico de kana. Daqui em diante, um novo nível só aparece como disponível com currículo definido e revisado, e usa um diagnóstico curto de kana para retomar só os grupos fracos.
- **Persistência**: chaves `ultrahub-japanese-*`; mudanças de formato precisam ler o progresso antigo.
- Há HTML cru e estilos inline nessas telas; não copie.

## Storybook

- `.storybook/preview.tsx` carrega o CSS real e o `MemoryRouter` (URL inicial: `parameters.initialEntries`). Providers, portais ou mocks globais entram ali, não em cada story. Não adicione router em story (`src/stories.test.ts` barra).
- Stories geradas por IA: `tags: ['ai-generated']`, mais `'needs-work'` até passarem no Vitest.
- Em `play`, `canvas` e `userEvent` vêm dos argumentos; `expect` de `storybook/test`.

## Fluxo de branches

- Branches de trabalho saem da `develop`, e os pull requests vão para ela.
- A `main` só recebe o pacote da `develop`, por um único pull request: cada merge nela publica na Vercel.

## Preferências de trabalho

- **README antes de cada commit**: verifique se a implementação toca em algum tópico que o `README.md` já tem e, se tocar, atualize-o. Não adicione tópicos novos sem solicitação do usuário.
- **Componentes base primeiro**: use os de `src/components/` antes de HTML cru ou componente novo. Se não cobrirem o caso, evolua o componente base em vez de contorná-lo.
- **Persistência só em `localStorage`** até haver atividade de backend (nada de APIs, banco, cookies de sessão ou libs de dados remotos). Use `try/catch` e prefixo `ultrahub-`.
- **Sem comentários no código**, salvo regra muito específica ou aviso necessário. Exceção atual: `font-size: 62.5%` em `src/index.css`.
- **Código em inglês** (incluindo classes CSS, nomes de stories e comentários); em português só textos visíveis ao usuário e a documentação (`docs/`, `CLAUDE.md`).
- **Commits em português do Brasil**: título e descrição da mensagem de commit são escritos em pt-BR; o rodapé de coautoria segue o formato padrão.
- Em decisões de implementação, **inclua sempre opções de bibliotecas existentes** (prós e contras) ao lado da solução feita à mão.
