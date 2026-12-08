import type { DefaultSchedulerCard, Grade } from 'ts-fsrs'
import type { Letter } from '../data/hiragana'
import type { JapaneseCourseSentence } from '../data/sentenceMining'
import type { Word, WordMode } from '../data/words'

export type ReviewItemKind = 'hiragana' | 'word' | 'sentence'

export interface HiraganaReviewItem {
  id: string
  kind: 'hiragana'
  letter: Letter
}

export interface WordReviewItem {
  id: string
  kind: 'word'
  word: Word
  mode: WordMode
}

export interface SentenceReviewItem {
  id: string
  kind: 'sentence'
  sentence: JapaneseCourseSentence
}

export type JapaneseReviewItem = HiraganaReviewItem | WordReviewItem | SentenceReviewItem

export type StoredSchedulerCard = Omit<DefaultSchedulerCard, 'dueAt' | 'lastReviewAt'> & {
  dueAt: string
  lastReviewAt: string | null
}

export interface JapaneseReviewCardRecord {
  card: StoredSchedulerCard
  introducedAt: string
}

export interface JapaneseReviewEvent {
  itemId: string
  kind: ReviewItemKind
  reviewedAt: string
  rating: Grade
  correct: boolean
}

export type JapaneseActivitySkill =
  | 'kana'
  | 'vocabulary'
  | 'reading'
  | 'grammar'
  | 'listening'
  | 'pronunciation'
  | 'conversation'
  | 'writing'

export type JapaneseActivityKind =
  | 'lesson'
  | 'review'
  | 'kana'
  | 'kanji'
  | 'dictation'
  | 'shadowing'
  | 'roleplay'
  | 'writing'

export interface JapaneseActivityEvent {
  id: string
  skill: JapaneseActivitySkill
  kind: JapaneseActivityKind
  label: string
  occurredAt: string
  durationSeconds: number
  correct?: boolean
}

export interface JapaneseLearningData {
  version: 1
  cards: Record<string, JapaneseReviewCardRecord>
  reviews: JapaneseReviewEvent[]
  activities?: JapaneseActivityEvent[]
}

export interface JapaneseStudyPlan {
  items: JapaneseReviewItem[]
  dueCount: number
  newHiraganaCount: number
  newWordCount: number
  newSentenceCount: number
  trackedCount: number
  totalCount: number
  reviewsToday: number
  accuracyLastSevenDays: number | null
  nextReviewAt: string | null
}
