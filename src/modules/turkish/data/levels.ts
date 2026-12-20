import type { ChapterContentProps } from '../../../components'
import { ALPHABET_CHAPTER_1, ALPHABET_CHAPTER_2, ALPHABET_CHAPTER_3, ALPHABET_CHAPTER_4, ALPHABET_CHAPTER_5, ALPHABET_CHAPTER_6, ALPHABET_CHAPTER_7 } from './alphabet/chapters'

export type ChapterContentData = Omit<ChapterContentProps, 'lang'>

export interface TurkishChapter {
  id: string
  title: string
  content?: ChapterContentData
}

export interface TurkishBook {
  id: string
  title: string
  chapters: TurkishChapter[]
}

export interface TurkishLevel {
  id: string
  title: string
  description: string
  books: TurkishBook[]
}

const chapters = (...titles: string[]): TurkishChapter[] =>
  titles.map((title, index) => ({ id: `chapter-${index + 1}`, title }))

const withContent = (list: TurkishChapter[], contents: ChapterContentData[]): TurkishChapter[] =>
  list.map((chapter, index) => ({ ...chapter, content: contents[index] }))

const sampleChapters = () => chapters('Exemplo A', 'Exemplo B', 'Exemplo C')

const testLevel = (level: number, letters: string): TurkishLevel => ({
  id: `level-${level}`,
  title: `Nível ${level}`,
  description: 'Exemplo para teste',
  books: [...letters].map((letter) => ({
    id: `test-${letter.toLowerCase()}`,
    title: letter,
    chapters: chapters('Exemplo A'),
  })),
})

export const TURKISH_LEVELS: TurkishLevel[] = [
  {
    id: 'level-1',
    title: 'Nível 1',
    description: 'Primeiras palavras',
    books: [
      {
        id: 'alphabet',
        title: 'Alfabeto',
        chapters: withContent(
          chapters(
            'Introdução ao alfabeto turco',
            'As 29 letras do alfabeto',
            'Vogais turcas',
            'Consoantes turcas',
            'Pronúncia e fonética',
            'Regras ortográficas e caracteres especiais',
            'Formação de sílabas e leitura',
            'Prática e avaliação',
          ),
          [ALPHABET_CHAPTER_1, ALPHABET_CHAPTER_2, ALPHABET_CHAPTER_3, ALPHABET_CHAPTER_4, ALPHABET_CHAPTER_5, ALPHABET_CHAPTER_6, ALPHABET_CHAPTER_7],
        ),
      },
      { id: 'greetings', title: 'Saudações e despedidas', chapters: sampleChapters() },
      { id: 'introductions', title: 'Apresentações', chapters: sampleChapters() },
    ],
  },
  testLevel(2, 'ABCD'),
  testLevel(3, 'E'),
  testLevel(4, 'FGHIJKLMNOPQ'),
  testLevel(5, 'RS'),
  testLevel(6, 'TUVWXYZ'),
]
