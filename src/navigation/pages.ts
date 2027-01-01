import { QUIZ_CATEGORIES } from '../modules/codeQuest/categories'
import type { QuestionCategory } from '../modules/codeQuest/data/questions'
import { TURKISH_LEVELS } from '../modules/turkish/data/levels'
import { Atom, Code, House, Landmark, Languages, MessageSquareText, MoonStar, Palette, Pencil, Puzzle, type LucideIcon } from 'lucide-react'

export interface PageDefinition {
  id: string
  path: string
  label: string
  icon: LucideIcon
  title: string
  description: string
  immersive?: boolean
}

export interface NavigationGroup {
  id: string
  label: string
  icon: LucideIcon
  pages: PageDefinition[]
}

export const homePage: PageDefinition = {
  id: 'home',
  path: '/',
  label: 'Início',
  icon: House,
  title: 'Início',
  description: 'Visão geral dos módulos de estudo do UltraHub.',
}

const turkishBase = '/languages/turkish'

export const turkishPaths = {
  home: turkishBase,
  study: `${turkishBase}/study`,
  book: (bookId: string) => `${turkishBase}/study/${bookId}`,
  chapter: (bookId: string, chapterId: string) => `${turkishBase}/study/${bookId}/${chapterId}`,
} as const

export const navigation: NavigationGroup[] = [
  {
    id: 'tech',
    label: 'Tech',
    icon: Code,
    pages: [
      {
        id: 'react',
        path: '/tech/react',
        label: 'React',
        icon: Atom,
        title: 'React',
        description: 'Exercícios e revisão dos conceitos de React.',
      },
      {
        id: 'prompting',
        path: '/tech/prompting',
        label: 'Prompting',
        icon: MessageSquareText,
        title: 'Prompting',
        description: 'Aprenda os tipos de prompt: zero-shot, one-shot, few-shot e mais.',
      },
      ...QUIZ_CATEGORIES.map((category) => ({
        id: category.id,
        path: `/tech/${category.id}`,
        label: category.label,
        icon: category.icon,
        title: category.title,
        description: category.description,
      })),
    ],
  },
  {
    id: 'design',
    label: 'Design',
    icon: Palette,
    pages: [
      {
        id: 'heuristics',
        path: '/design/heuristics',
        label: 'Heurísticas',
        icon: Puzzle,
        title: 'Heurísticas de Nielsen',
        description: 'Aprenda a reconhecer as 10 heurísticas de usabilidade.',
      },
    ],
  },
  {
    id: 'languages',
    label: 'Línguas',
    icon: Languages,
    pages: [
      {
        id: 'japanese',
        path: '/languages/japanese',
        label: 'Japonês',
        icon: Landmark,
        title: 'Japonês',
        description: 'Prática de kana, vocabulário e frases em japonês.',
      },
      {
        id: 'turkish',
        path: turkishBase,
        label: 'Turco',
        icon: MoonStar,
        title: 'Turco',
        description: 'Alfabeto, vocabulário e gramática do turco.',
      },
    ],
  },
]

const practiceBase = '/languages/japanese/practice'

export const japanesePaths = {
  practice: practiceBase,
  course: '/languages/japanese/course/n5',
  courseRoute: '/languages/japanese/course/:level',
  courseForLevel: (level: string) => `/languages/japanese/course/${level.toLowerCase()}`,
  kanaCourse: `${practiceBase}?activity=kana&mode=course`,
  lesson: '/languages/japanese/lesson',
  checkpoint: '/languages/japanese/course/n5/checkpoint',
  checkpointRoute: '/languages/japanese/course/:level/checkpoint',
  checkpointForLevel: (level: string) => `/languages/japanese/course/${level.toLowerCase()}/checkpoint`,
  statistics: '/languages/japanese/statistics',
  review: `${practiceBase}/review`,
  lettersHome: `${practiceBase}/letters`,
  lettersConfig: `${practiceBase}/letters/config`,
  wordsHome: `${practiceBase}/words`,
  wordsConfig: `${practiceBase}/words/config`,
  writingGame: `${practiceBase}/writing-game`,
  game: `${practiceBase}/game`,
  result: `${practiceBase}/result`,
} as const

export const profilePage: PageDefinition = {
  id: 'profile',
  path: '/profile',
  label: 'Perfil e preferências',
  icon: Pencil,
  title: 'Perfil e preferências',
  description: 'Personalize seu ritmo, tema e acessibilidade.',
}

const heuristicsBase = '/design/heuristics'

export const heuristicsPaths = {
  home: heuristicsBase,
  practice: `${heuristicsBase}/practice`,
  game: `${heuristicsBase}/game`,
  result: `${heuristicsBase}/result`,
} as const

const promptingBase = '/tech/prompting'

export const promptingPaths = {
  home: promptingBase,
  practice: `${promptingBase}/practice`,
  game: `${promptingBase}/game`,
  result: `${promptingBase}/result`,
} as const

export const quizPaths =(category: QuestionCategory) => {
  const base = `/tech/${category}`
  return {
    home: base,
    practice: `${base}/practice`,
    game: `${base}/game`,
    result: `${base}/result`,
  }
}

const detailPage = (
  id: string,
  path: string,
  title: string,
  description: string,
  immersive = false,
): PageDefinition => ({ id, path, label: title, icon: Pencil, title, description, immersive })

export const japanesePracticePage = detailPage(
  'japanese-practice',
  japanesePaths.practice,
  'Praticar japonês',
  'Escolha o módulo e treine hiragana e palavras.',
)

export const japaneseDetailPages: PageDefinition[] = [
  japanesePracticePage,
  detailPage('japanese-course', japanesePaths.courseRoute, 'Trilha de japonês', 'Veja as unidades, objetivos e lições do curso de japonês.'),
  detailPage('japanese-lesson', japanesePaths.lesson, 'Lição N5', 'Leia, escute e recupere o conteúdo em contexto.'),
  detailPage('japanese-checkpoint', japanesePaths.checkpointRoute, 'Checkpoint do curso', 'Recupere os principais conteúdos da unidade e veja o que revisar.'),
  detailPage('japanese-statistics', japanesePaths.statistics, 'Estatísticas', 'Acompanhe seu estudo com dados registrados.'),
  detailPage('japanese-review', japanesePaths.review, 'Revisão espaçada', 'Revise hiragana e palavras no momento certo.'),
  detailPage('japanese-letters', japanesePaths.lettersHome, 'Letras', 'Pratique hiragana, um caractere por vez.'),
  detailPage('japanese-letters-config', japanesePaths.lettersConfig, 'Letras: modo livre', 'Escolha os grupos e a quantidade de cards.'),
  detailPage('japanese-words', japanesePaths.wordsHome, 'Palavras', 'Pratique palavras simples escritas em hiragana.'),
  detailPage('japanese-words-config', japanesePaths.wordsConfig, 'Palavras: modo livre', 'Escolha as categorias e a quantidade de palavras.'),
  detailPage('japanese-writing-game', japanesePaths.writingGame, 'Caderno de escrita', 'Escreva palavras japonesas a partir de ilustrações.', true),
  detailPage('japanese-game', japanesePaths.game, 'Partida', 'Responda os cards um a um.', true),
  detailPage('japanese-result', japanesePaths.result, 'Resultado', 'Revise seus acertos e erros.'),
]

export const heuristicsDetailPages: PageDefinition[] = [
  detailPage('heuristics-practice', heuristicsPaths.practice, 'Heurísticas: o jogo', 'Identifique a heurística de Nielsen de cada situação.'),
  detailPage('heuristics-game', heuristicsPaths.game, 'Partida', 'Responda as perguntas e navegue entre elas.', true),
  detailPage('heuristics-result', heuristicsPaths.result, 'Resultado', 'Veja sua pontuação e o gabarito completo.'),
]

export const promptingDetailPages: PageDefinition[] = [
  detailPage('prompting-practice', promptingPaths.practice, 'Prompting: escolha seu treino', 'Escolha a quantidade de perguntas do quiz.'),
  detailPage('prompting-game', promptingPaths.game, 'Quiz', 'Identifique o tipo de prompt de cada pergunta.', true),
  detailPage('prompting-result', promptingPaths.result, 'Resultado', 'Veja seu desempenho e treine seus erros.'),
]

export const quizDetailPages:PageDefinition[] = QUIZ_CATEGORIES.flatMap((category) => {
  const paths = quizPaths(category.id)
  return [
    detailPage(`${category.id}-practice`, paths.practice, `${category.label}: escolha seu treino`, 'Escolha um modo pronto ou monte seu próprio quiz.'),
    detailPage(`${category.id}-game`, paths.game, 'Quiz', 'Responda as perguntas uma a uma.', true),
    detailPage(`${category.id}-result`, paths.result, 'Resultado', 'Veja seu desempenho e treine seus erros.'),
  ]
})

export const turkishDetailPages: PageDefinition[] = [
  detailPage('turkish-study', turkishPaths.study, 'Turco: estudo', 'Escolha um livro para estudar.'),
  ...TURKISH_LEVELS.flatMap((level) =>
    level.books.filter((book) => !book.comingSoon).flatMap((book) => [
      detailPage(`turkish-book-${book.id}`, turkishPaths.book(book.id), book.title, level.title),
      ...book.chapters.map((chapter) =>
        detailPage(
          `turkish-chapter-${book.id}-${chapter.id}`,
          turkishPaths.chapter(book.id, chapter.id),
          chapter.title,
          book.title,
        ),
      ),
    ]),
  ),
]

export const notFoundPage: PageDefinition = {
  id: 'not-found',
  path: '*',
  label: 'Não encontrada',
  icon: House,
  title: 'Página não encontrada',
  description: 'O endereço acessado não existe no UltraHub.',
}

export const allPages: PageDefinition[] = [
  homePage,
  profilePage,
  ...navigation.flatMap((group) => group.pages),
  ...japaneseDetailPages,
  ...heuristicsDetailPages,
  ...promptingDetailPages,
  ...quizDetailPages,
  ...turkishDetailPages,
]

export const findPageByPath = (pathname: string): PageDefinition | undefined => {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const pathnameSegments = normalized.split('/')
  return allPages.find((page) => {
    const routeSegments = page.path.split('/')
    return routeSegments.length === pathnameSegments.length && routeSegments.every((segment, index) =>
      segment.startsWith(':') || segment === pathnameSegments[index],
    )
  })
}
