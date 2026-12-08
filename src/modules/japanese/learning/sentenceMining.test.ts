import { afterEach, describe, expect, it, vi } from 'vitest'
import { JAPANESE_COURSE_SENTENCES } from '../data/sentenceMining'
import {
  getSavedJapaneseCourseSentenceIds,
  JAPANESE_COURSE_PROGRESS_STORAGE_KEY,
  readJapaneseCourseProgress,
  saveJapaneseCourseSentenceForReview,
  writeJapaneseCourseProgress,
  type JapaneseCourseProgress,
} from './courseProgress'
import { buildJapaneseOverview } from './analytics'
import { createJapaneseStudyPlan } from './progress'
import { reviewRatings, scheduleReview } from './scheduler'
import type { JapaneseLearningData, SentenceReviewItem } from './types'

const sentence = JAPANESE_COURSE_SENTENCES[0]
const anotherSentence = JAPANESE_COURSE_SENTENCES[1]

if (!sentence) throw new Error('Expected at least one curated sentence in the Japanese course.')
if (!anotherSentence) throw new Error('Expected multiple curated sentences in the Japanese course.')

const sentenceItem: SentenceReviewItem = {
  id: sentence.id,
  kind: 'sentence',
  sentence,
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
  activities: [],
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

describe('sentence mining ligado ao SRS', () => {
  it('só oferece frases salvas explicitamente e não simula uma revisão ao salvar', () => {
    const date = new Date('2026-12-02T12:00:00.000Z')
    const unsavedPlan = createJapaneseStudyPlan(emptyLearningData, date, new Set())
    expect(unsavedPlan.items.some((item) => item.kind === 'sentence')).toBe(false)

    const savedProgress = saveJapaneseCourseSentenceForReview(
      saveJapaneseCourseSentenceForReview(emptyCourseProgress, sentence.id),
      anotherSentence.id,
    )
    const savedIds = getSavedJapaneseCourseSentenceIds(savedProgress)
    const savedPlan = createJapaneseStudyPlan(emptyLearningData, date, new Set(), savedIds)

    expect(savedPlan.items.filter((item) => item.kind === 'sentence')).toEqual([sentenceItem])
    expect(savedPlan.newSentenceCount).toBe(1)
    expect(savedProgress.completedLessonIds).toEqual([])
    expect(emptyLearningData.cards).toEqual({})
    expect(emptyLearningData.reviews).toEqual([])
  })

  it('agrega a frase ao histórico SRS após uma avaliação e limita frases novas a uma por dia', async () => {
    const now = new Date('2026-12-02T12:00:00.000Z')
    const outcome = await scheduleReview(emptyLearningData, sentenceItem, reviewRatings.good, true, now)
    const savedIds = new Set([sentence.id, anotherSentence.id])
    const plan = createJapaneseStudyPlan(outcome.data, now, new Set(), savedIds)
    const overview = buildJapaneseOverview(outcome.data, now)

    expect(outcome.data.reviews[0]).toMatchObject({ itemId: sentence.id, kind: 'sentence', correct: true })
    expect(plan.newSentenceCount).toBe(0)
    expect(overview.trackedSentences).toBe(1)
    expect(overview.skills.find((skill) => skill.skill === 'reading')).toMatchObject({
      sessions: 1,
      evaluations: 1,
      accuracy: 100,
    })
  })

  it('persiste frases salvas, ignora IDs desconhecidos e aceita progresso antigo', () => {
    installMemoryStorage()
    const savedProgress = saveJapaneseCourseSentenceForReview(emptyCourseProgress, sentence.id)

    expect(writeJapaneseCourseProgress(savedProgress)).toBe(true)
    expect(readJapaneseCourseProgress().savedSentenceIds).toEqual([sentence.id])
    expect(saveJapaneseCourseSentenceForReview(savedProgress, 'unknown-sentence')).toBe(savedProgress)

    installMemoryStorage(JSON.stringify({ version: 1, completedLessonIds: [], completedKanaLessonIds: [] }))
    expect(readJapaneseCourseProgress().savedSentenceIds).toEqual([])

    installMemoryStorage(JSON.stringify({
      version: 1,
      completedLessonIds: [],
      completedKanaLessonIds: [],
      savedSentenceIds: [sentence.id, 'unknown-sentence'],
    }))
    expect(readJapaneseCourseProgress().savedSentenceIds).toEqual([sentence.id])
  })
})
