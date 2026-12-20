export interface TurkishBook {
  id: string
  title: string
}

export interface TurkishLevel {
  id: string
  title: string
  description: string
  books: TurkishBook[]
}

const testLevel = (level: number, letters: string): TurkishLevel => ({
  id: `level-${level}`,
  title: `Nível ${level}`,
  description: 'Exemplo para teste',
  books: [...letters].map((letter) => ({ id: `test-${letter.toLowerCase()}`, title: letter })),
})

export const TURKISH_LEVELS: TurkishLevel[] = [
  {
    id: 'level-1',
    title: 'Nível 1',
    description: 'Primeiras palavras',
    books: [
      { id: 'alphabet', title: 'Alfabeto' },
      { id: 'greetings', title: 'Saudações e despedidas' },
      { id: 'introductions', title: 'Apresentações' },
    ],
  },
  testLevel(2, 'ABCD'),
  testLevel(3, 'E'),
  testLevel(4, 'FGHIJKLMNOPQ'),
  testLevel(5, 'RS'),
  testLevel(6, 'TUVWXYZ'),
]
