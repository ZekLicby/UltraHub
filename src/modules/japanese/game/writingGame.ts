export type WritingCueId = 'dog' | 'cat' | 'water'

export interface WritingGamePrompt {
  id: string
  cue: WritingCueId
  accessibleDescription: string
  reading: string
  kanji: string
  meaning: string
  example: string
  exampleMeaning: string
}

export const WRITING_GAME_PROMPTS: WritingGamePrompt[] = [
  {
    id: 'dog',
    cue: 'dog',
    accessibleDescription: 'Ilustração de um cachorro',
    reading: 'いぬ',
    kanji: '犬',
    meaning: 'cachorro',
    example: '犬がいます。',
    exampleMeaning: 'Há um cachorro.',
  },
  {
    id: 'cat',
    cue: 'cat',
    accessibleDescription: 'Ilustração de um gato',
    reading: 'ねこ',
    kanji: '猫',
    meaning: 'gato',
    example: '猫がいます。',
    exampleMeaning: 'Há um gato.',
  },
  {
    id: 'water',
    cue: 'water',
    accessibleDescription: 'Ilustração de água',
    reading: 'みず',
    kanji: '水',
    meaning: 'água',
    example: '水を飲みます。',
    exampleMeaning: 'Bebo água.',
  },
]
