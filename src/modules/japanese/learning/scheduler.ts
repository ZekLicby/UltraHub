import { DefaultScheduler, Rating, type DefaultSchedulerCard, type Grade } from 'ts-fsrs'
import type { JapaneseLearningData, JapaneseReviewCardRecord, JapaneseReviewItem } from './types'

const schedulerPromise = DefaultScheduler()

export interface ReviewOutcome {
  data: JapaneseLearningData
  dueAt: string
}

const serializeCard = (card: DefaultSchedulerCard): JapaneseReviewCardRecord['card'] => ({
  ...card,
  dueAt: card.dueAt.toISOString(),
  lastReviewAt: card.lastReviewAt?.toISOString() ?? null,
})

const deserializeCard = (card: JapaneseReviewCardRecord['card']): DefaultSchedulerCard => ({
  ...card,
  dueAt: new Date(card.dueAt),
  lastReviewAt: card.lastReviewAt ? new Date(card.lastReviewAt) : null,
})

export async function scheduleReview(
  data: JapaneseLearningData,
  item: JapaneseReviewItem,
  rating: Grade,
  correct: boolean,
  now = new Date(),
): Promise<ReviewOutcome> {
  const scheduler = await schedulerPromise
  const existing = data.cards[item.id]
  const card = existing
    ? deserializeCard(existing.card)
    : scheduler.newCard({ cardId: item.id, now })
  const result = scheduler.review({ card, grade: rating, now })
  const reviewedAt = now.toISOString()
  const nextData: JapaneseLearningData = {
    ...data,
    cards: {
      ...data.cards,
      [item.id]: {
        card: serializeCard(result.card),
        introducedAt: existing?.introducedAt ?? reviewedAt,
      },
    },
    reviews: [
      ...data.reviews,
      { itemId: item.id, kind: item.kind, reviewedAt, rating, correct },
    ].slice(-2000),
  }

  return { data: nextData, dueAt: result.card.dueAt.toISOString() }
}

export const reviewRatings = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
} satisfies Record<string, Grade>
