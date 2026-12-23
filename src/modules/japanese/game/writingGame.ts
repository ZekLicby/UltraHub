export interface WritingGameWord {
  id: string
  reading: string
  kanji: string
  meaning: string
  example: string
  exampleMeaning: string
}

export interface WritingGameRound {
  id: string
  word: WritingGameWord
  character: string
  characterIndex: number
}

export const WRITING_GAME_WORDS: WritingGameWord[] = [
  {
    id: 'atama',
    reading: 'あたま',
    kanji: '頭',
    meaning: 'cabeça',
    example: '頭がいたいです。',
    exampleMeaning: 'Minha cabeça dói.',
  },
  {
    id: 'kami',
    reading: 'かみ',
    kanji: '髪',
    meaning: 'cabelo',
    example: '髪が長いです。',
    exampleMeaning: 'O cabelo é comprido.',
  },
  {
    id: 'me',
    reading: 'め',
    kanji: '目',
    meaning: 'olho',
    example: '目が大きいです。',
    exampleMeaning: 'Os olhos são grandes.',
  },
]

export const WRITING_GAME_ROUNDS: WritingGameRound[] = WRITING_GAME_WORDS.flatMap((word) =>
  [...word.reading].map((character, characterIndex) => ({
    id: `${word.id}-${characterIndex}`,
    word,
    character,
    characterIndex,
  })),
)
