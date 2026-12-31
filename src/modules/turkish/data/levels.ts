import type { ChapterContentProps } from '../../../components'
import { ALPHABET_CHAPTER_1, ALPHABET_CHAPTER_2, ALPHABET_CHAPTER_3, ALPHABET_CHAPTER_4, ALPHABET_CHAPTER_5, ALPHABET_CHAPTER_6, ALPHABET_CHAPTER_7 } from './alphabet/chapters'
import { NUMBERS_CHAPTER_1 } from './numbers/chapters'

export type ChapterContentData = Omit<ChapterContentProps, 'lang'>

export interface TurkishChapter {
  id: string
  title: string
  content: ChapterContentData
}

export interface TurkishBook {
  id: string
  title: string
  comingSoon?: boolean
  chapters: TurkishChapter[]
}

export interface TurkishLevel {
  id: string
  title: string
  description: string
  books: TurkishBook[]
}

const bookChapters = (entries: [string, ChapterContentData][]): TurkishChapter[] =>
  entries.map(([title, content], index) => ({ id: `chapter-${index + 1}`, title, content }))

const comingSoon = (id: string, title: string): TurkishBook => ({ id, title, comingSoon: true, chapters: [] })

export const TURKISH_LEVELS: TurkishLevel[] = [
  {
    id: 'level-1',
    title: 'Nível 1',
    description: 'Primeiras palavras',
    books: [
      {
        id: 'alphabet',
        title: 'Alfabeto',
        chapters: bookChapters([
          ['Introdução ao alfabeto turco', ALPHABET_CHAPTER_1],
          ['As 29 letras do alfabeto', ALPHABET_CHAPTER_2],
          ['Vogais turcas', ALPHABET_CHAPTER_3],
          ['Consoantes turcas', ALPHABET_CHAPTER_4],
          ['Pronúncia e fonética', ALPHABET_CHAPTER_5],
          ['Regras ortográficas e caracteres especiais', ALPHABET_CHAPTER_6],
          ['Formação de sílabas e leitura', ALPHABET_CHAPTER_7],
        ]),
      },
      comingSoon('greetings', 'Saudações e despedidas'),
      comingSoon('introductions', 'Apresentações'),
      {
        id: 'numbers',
        title: 'Números',
        chapters: bookChapters([['Os números de 0 a 9', NUMBERS_CHAPTER_1]]),
      },
    ],
  },
]
