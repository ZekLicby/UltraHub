export interface TurkishChapter {
  id: string
  title: string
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
      { id: 'alphabet', title: 'Alfabeto', chapters: chapters(
          'Introdução ao alfabeto turco',
          'As 29 letras do alfabeto',
          'Vogais turcas',
          'Consoantes turcas',
          'Pronúncia e fonética',
          'Regras ortográficas e caracteres especiais',
          'Formação de sílabas e leitura',
          'Prática e avaliação',
        ) },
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
