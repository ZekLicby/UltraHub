import { afterEach, describe, expect, it, vi } from 'vitest'
import { JAPANESE_COURSE_LESSONS } from '../data/courseLessons'
import { WORDS } from '../data/words'
import { expectedWordAnswer, isWordCorrect } from '../game/answers'
import { REVIEW_ITEMS_BY_ID } from './catalog'
import {
  getCompletedJapaneseCourseVocabulary,
  JAPANESE_COURSE_PROGRESS_STORAGE_KEY,
  readJapaneseCourseProgress,
  saveJapaneseCourseVocabularyForReview,
  writeJapaneseCourseProgress,
  type JapaneseCourseProgress,
} from './courseProgress'
import { createJapaneseStudyPlan } from './progress'
import type { JapaneseLearningData } from './types'

const vocabularyNotInGeneralCatalog = JAPANESE_COURSE_LESSONS
  .flatMap((lesson) => lesson.vocabulary)
  .find((entry) => !WORDS.some((word) => word.japanese === entry.japanese))

if (!vocabularyNotInGeneralCatalog) {
  throw new Error('Expected at least one course word that is not in the general vocabulary catalog.')
}

const emptyCourseProgress: JapaneseCourseProgress = {
  version: 1,
  completedLessonIds: [],
  completedKanaLessonIds: [],
  savedVocabulary: [],
  savedSentenceIds: [],
  kanaLessonAttempts: {},
  responses: {},
  checkpointAttempts: {},
  resolvedCheckpointQuestionIds: [],
}

const emptyLearningData: JapaneseLearningData = {
  version: 1,
  cards: {},
  reviews: [],
}

const installMemoryStorage = (initialValue?: string) => {
  const values = new Map<string, string>()
  if (initialValue) values.set(JAPANESE_COURSE_PROGRESS_STORAGE_KEY, initialValue)
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  })
  return values
}

afterEach(() => vi.unstubAllGlobals())

describe('vocabulário contextual ligado à revisão SRS', () => {
  it('salva uma palavra como elegível sem alterar progresso de lição ou simular revisão', () => {
    const savedProgress = saveJapaneseCourseVocabularyForReview(
      emptyCourseProgress,
      vocabularyNotInGeneralCatalog.japanese,
    )

    expect(savedProgress.savedVocabulary).toContain(vocabularyNotInGeneralCatalog.japanese)
    expect(savedProgress.completedLessonIds).toEqual([])
    expect(savedProgress.checkpointAttempts).toEqual({})
    expect(emptyCourseProgress.savedVocabulary).toEqual([])
  })

  it('inclui a palavra salva no plano de novos cartões quando há espaço na cota', () => {
    const savedProgress = saveJapaneseCourseVocabularyForReview(
      emptyCourseProgress,
      vocabularyNotInGeneralCatalog.japanese,
    )
    const eligibleVocabulary = getCompletedJapaneseCourseVocabulary(savedProgress)
    const plan = createJapaneseStudyPlan(
      emptyLearningData,
      new Date('2026-12-02T12:00:00.000Z'),
      eligibleVocabulary,
    )

    expect(eligibleVocabulary.has(vocabularyNotInGeneralCatalog.japanese)).toBe(true)
    expect(plan.items.some((item) => item.kind === 'word' && item.word.japanese === vocabularyNotInGeneralCatalog.japanese)).toBe(true)
    expect(emptyLearningData.cards).toEqual({})
    expect(emptyLearningData.reviews).toEqual([])
  })

  it('usa a leitura em kana como resposta ativa para palavras curriculares novas', () => {
    const wordItem = REVIEW_ITEMS_BY_ID.get(`word:${vocabularyNotInGeneralCatalog.japanese}:sound`)
    expect(wordItem?.kind).toBe('word')
    if (wordItem?.kind !== 'word') return

    expect(wordItem.word.readingKana).toBe(vocabularyNotInGeneralCatalog.reading)
    expect(expectedWordAnswer(wordItem.word, 'sound')).toBe(vocabularyNotInGeneralCatalog.reading)
    expect(isWordCorrect(wordItem.word, 'sound', vocabularyNotInGeneralCatalog.reading)).toBe(true)
    expect(isWordCorrect(wordItem.word, 'sound', wordItem.word.romanization)).toBe(false)
  })

  it('não salva palavras que não pertencem ao currículo', () => {
    const savedProgress = saveJapaneseCourseVocabularyForReview(emptyCourseProgress, 'unregistered-word')
    expect(savedProgress).toBe(emptyCourseProgress)
  })

  it('persiste e recupera a seleção de palavras salvas', () => {
    installMemoryStorage()
    const savedProgress = saveJapaneseCourseVocabularyForReview(
      emptyCourseProgress,
      vocabularyNotInGeneralCatalog.japanese,
    )

    expect(writeJapaneseCourseProgress(savedProgress)).toBe(true)
    expect(readJapaneseCourseProgress().savedVocabulary).toContain(vocabularyNotInGeneralCatalog.japanese)
  })

  it('lê o progresso antigo sem falhar quando ainda não tinha a lista salva', () => {
    installMemoryStorage(JSON.stringify({
      version: 1,
      completedLessonIds: [],
      completedKanaLessonIds: [],
    }))

    expect(readJapaneseCourseProgress().savedVocabulary).toEqual([])
  })
})
