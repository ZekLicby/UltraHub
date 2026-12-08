export interface LessonVocabularyItem {
  id: string
  japanese: string
  reading: string
  meaning: string
  example: string
}

export interface JapaneseLesson {
  id: string
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
  title: string
  topic: string
  passage: string
  translation: string
  vocabulary: LessonVocabularyItem[]
  grammarPattern: string
  grammarExplanation: string
  grammarExample: string
  recallQuestion: string
  recallOptions: { id: string; label: string }[]
  recallAnswer: string
}

export const JAPANESE_LESSONS: JapaneseLesson[] = [
  {
    id: 'n5-morning-city',
    level: 'N5',
    title: 'Uma manhã no caminho',
    topic: 'Rotina · deslocamento',
    passage: 'わたしは まいあさ ７じに おきます。みずを のんで、えきまで あるきます。',
    translation: 'Eu me levanto às 7h todas as manhãs. Bebo água e caminho até a estação.',
    vocabulary: [
      { id: 'okimasu', japanese: 'おきます', reading: 'おきます', meaning: 'levantar-se', example: '７じに おきます。' },
      { id: 'mizu', japanese: 'みず', reading: 'みず', meaning: 'água', example: 'みずを のんで。' },
      { id: 'eki', japanese: 'えき', reading: 'えき', meaning: 'estação', example: 'えきまで。' },
      { id: 'arukimasu', japanese: 'あるきます', reading: 'あるきます', meaning: 'andar; caminhar', example: 'えきまで あるきます。' },
    ],
    grammarPattern: '〜て、〜ます',
    grammarExplanation: 'A forma て liga uma ação à seguinte. Nesta frase, beber água vem antes de caminhar até a estação.',
    grammarExample: 'みずを のんで、えきまで あるきます。',
    recallQuestion: 'O que a pessoa faz depois de beber água?',
    recallOptions: [
      { id: 'station', label: 'Vai caminhando até a estação' },
      { id: 'school', label: 'Vai para a escola' },
      { id: 'home', label: 'Volta para casa' },
    ],
    recallAnswer: 'station',
  },
]
