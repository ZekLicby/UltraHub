import { REVIEW_ITEMS, REVIEW_ITEMS_BY_ID, SENTENCE_REVIEW_ITEMS, WORD_REVIEW_ITEMS, wordContentKey } from './catalog'
import type {
  JapaneseLearningData,
  JapaneseReviewCardRecord,
  JapaneseReviewEvent,
  JapaneseStudyPlan,
  JapaneseActivityEvent,
  ReviewItemKind,
} from './types'

export const JAPANESE_PROGRESS_STORAGE_KEY = 'ultrahub-japanese-progress'
export const NEW_HIRAGANA_PER_DAY = 5
export const NEW_WORDS_PER_DAY = 5
export const NEW_SENTENCES_PER_DAY = 1

const emptyLearningData = (): JapaneseLearningData => ({ version: 1, cards: {}, reviews: [], activities: [] })

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isValidDateString = (value: unknown): value is string =>
  typeof value === 'string' && Number.isFinite(new Date(value).getTime())

const isStoredCard = (value: unknown): value is JapaneseReviewCardRecord => {
  if (!isRecord(value) || !isRecord(value.card) || !isValidDateString(value.introducedAt)) return false
  const card = value.card
  const numericFields = ['stabilityFast', 'stability', 'difficulty', 'reps', 'lapses', 'scheduledDays']
  return (
    typeof card.cardId === 'string' &&
    isValidDateString(card.dueAt) &&
    (card.lastReviewAt === null || isValidDateString(card.lastReviewAt)) &&
    numericFields.every((field) => typeof card[field] === 'number' && Number.isFinite(card[field])) &&
    [0, 1, 2, 3].includes(card.state as number) &&
    typeof card.scheduleStatus === 'string'
  )
}

const isReviewEvent = (value: unknown): value is JapaneseReviewEvent => {
  if (!isRecord(value)) return false
  return (
    typeof value.itemId === 'string' &&
    (value.kind === 'hiragana' || value.kind === 'word' || value.kind === 'sentence') &&
    isValidDateString(value.reviewedAt) &&
    [1, 2, 3, 4].includes(value.rating as number) &&
    typeof value.correct === 'boolean'
  )
}

const activitySkills = [
  'kana',
  'vocabulary',
  'reading',
  'grammar',
  'listening',
  'pronunciation',
  'conversation',
  'writing',
] as const

const activityKinds = ['lesson', 'review', 'kana', 'kanji', 'dictation', 'shadowing', 'roleplay', 'writing'] as const

const isActivityEvent = (value: unknown): value is JapaneseActivityEvent => {
  if (!isRecord(value)) return false
  return (
    typeof value.id === 'string' &&
    activitySkills.includes(value.skill as (typeof activitySkills)[number]) &&
    activityKinds.includes(value.kind as (typeof activityKinds)[number]) &&
    typeof value.label === 'string' &&
    isValidDateString(value.occurredAt) &&
    typeof value.durationSeconds === 'number' &&
    Number.isFinite(value.durationSeconds) &&
    value.durationSeconds >= 0 &&
    (value.correct === undefined || typeof value.correct === 'boolean')
  )
}

export function readJapaneseLearningData(): JapaneseLearningData {
  try {
    const serialized = localStorage.getItem(JAPANESE_PROGRESS_STORAGE_KEY)
    if (!serialized) return emptyLearningData()

    const parsed: unknown = JSON.parse(serialized)
    if (!isRecord(parsed) || parsed.version !== 1 || !isRecord(parsed.cards) || !Array.isArray(parsed.reviews)) {
      return emptyLearningData()
    }

    const cards = Object.fromEntries(
      Object.entries(parsed.cards).filter(([, card]) => isStoredCard(card)),
    ) as JapaneseLearningData['cards']
    const reviews = parsed.reviews.filter(isReviewEvent).slice(-2000)
    const activities = Array.isArray(parsed.activities)
      ? parsed.activities.filter(isActivityEvent).slice(-2000)
      : []
    return { version: 1, cards, reviews, activities }
  } catch {
    return emptyLearningData()
  }
}

export function writeJapaneseLearningData(data: JapaneseLearningData): boolean {
  try {
    localStorage.setItem(JAPANESE_PROGRESS_STORAGE_KEY, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}

const localDateKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

const introducedToday = (
  data: JapaneseLearningData,
  kind: ReviewItemKind,
  today: string,
): number =>
  Object.entries(data.cards).filter(([itemId, record]) => {
    const item = REVIEW_ITEMS_BY_ID.get(itemId)
    return item?.kind === kind && localDateKey(new Date(record.introducedAt)) === today
  }).length

export function createJapaneseStudyPlan(
  data: JapaneseLearningData = readJapaneseLearningData(),
  now = new Date(),
  eligibleWordReadings?: ReadonlySet<string>,
  eligibleSentenceIds?: ReadonlySet<string>,
): JapaneseStudyPlan {
  const today = localDateKey(now)
  const dueItems = Object.entries(data.cards)
    .filter(([itemId, record]) => REVIEW_ITEMS_BY_ID.has(itemId) && new Date(record.card.dueAt) <= now)
    .sort(([, left], [, right]) => left.card.dueAt.localeCompare(right.card.dueAt))
    .flatMap(([itemId]) => {
      const item = REVIEW_ITEMS_BY_ID.get(itemId)
      return item ? [item] : []
    })

  const trackedIds = new Set(Object.keys(data.cards).filter((itemId) => REVIEW_ITEMS_BY_ID.has(itemId)))
  const introducedHiragana = introducedToday(data, 'hiragana', today)
  const introducedWordKeysToday = new Set(
    Object.entries(data.cards).flatMap(([itemId, record]) => {
      const item = REVIEW_ITEMS_BY_ID.get(itemId)
      return item?.kind === 'word' && localDateKey(new Date(record.introducedAt)) === today
        ? [wordContentKey(item.word)]
        : []
    }),
  )
  const introducedWords = introducedWordKeysToday.size
  const newHiragana = REVIEW_ITEMS.filter(
    (item) => item.kind === 'hiragana' && !trackedIds.has(item.id),
  ).slice(0, Math.max(0, NEW_HIRAGANA_PER_DAY - introducedHiragana))
  const availableWordModes = WORD_REVIEW_ITEMS.filter(
    (item) =>
      !trackedIds.has(item.id) &&
      !introducedWordKeysToday.has(wordContentKey(item.word)) &&
      (eligibleWordReadings === undefined || eligibleWordReadings.has(item.word.japanese)),
  )
  const uniqueWordCandidates = new Map<string, typeof availableWordModes>()
  availableWordModes.forEach((item) => {
    const key = wordContentKey(item.word)
    const modes = uniqueWordCandidates.get(key) ?? []
    modes.push(item)
    uniqueWordCandidates.set(key, modes)
  })
  const newWords = [...uniqueWordCandidates.values()]
    .map((modes) => modes[0])
    .filter((item) => item !== undefined)
    .slice(0, Math.max(0, NEW_WORDS_PER_DAY - introducedWords))
  const introducedSentences = introducedToday(data, 'sentence', today)
  const newSentences = SENTENCE_REVIEW_ITEMS
    .filter((item) => eligibleSentenceIds?.has(item.sentence.id) && !trackedIds.has(item.id))
    .slice(0, Math.max(0, NEW_SENTENCES_PER_DAY - introducedSentences))
  const dayAgo = now.getTime() - 7 * 24 * 60 * 60 * 1000
  const recentReviews = data.reviews.filter((review) => {
    const reviewedAt = new Date(review.reviewedAt).getTime()
    return reviewedAt >= dayAgo && reviewedAt <= now.getTime()
  })
  const reviewsToday = data.reviews.filter((review) => localDateKey(new Date(review.reviewedAt)) === today).length
  const nextReviewAt = Object.values(data.cards)
    .map((record) => record.card.dueAt)
    .filter((dueAt) => new Date(dueAt) > now)
    .sort((left, right) => left.localeCompare(right))[0] ?? null

  return {
    items: [...dueItems, ...newHiragana, ...newWords, ...newSentences],
    dueCount: dueItems.length,
    newHiraganaCount: newHiragana.length,
    newWordCount: newWords.length,
    newSentenceCount: newSentences.length,
    trackedCount: trackedIds.size,
    totalCount: REVIEW_ITEMS.length,
    reviewsToday,
    accuracyLastSevenDays: recentReviews.length
      ? Math.round((recentReviews.filter((review) => review.correct).length / recentReviews.length) * 100)
      : null,
    nextReviewAt,
  }
}

