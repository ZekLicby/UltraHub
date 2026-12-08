import { REVIEW_ITEMS_BY_ID, wordContentKey } from './catalog'
import type { JapaneseCourseCheckpointRecovery } from './courseProgress'
import type { JapaneseActivityEvent, JapaneseActivityKind, JapaneseActivitySkill, JapaneseLearningData, JapaneseStudyPlan } from './types'

export const JAPANESE_SKILLS: { id: JapaneseActivitySkill; label: string }[] = [
  { id: 'kana', label: 'Kana' },
  { id: 'vocabulary', label: 'Vocabulário' },
  { id: 'reading', label: 'Leitura' },
  { id: 'grammar', label: 'Gramática' },
  { id: 'listening', label: 'Escuta' },
  { id: 'pronunciation', label: 'Pronúncia' },
  { id: 'conversation', label: 'Conversação' },
  { id: 'writing', label: 'Escrita' },
]

export interface DailyStudyPoint {
  date: string
  label: string
  minutes: number
  reviews: number
}

export interface SkillSummary {
  skill: JapaneseActivitySkill
  label: string
  sessions: number
  evaluations: number
  accuracy: number | null
  minutes: number
}

export interface RecentActivity {
  id: string
  label: string
  occurredAt: string
  skill: JapaneseActivitySkill
}

export interface RecurringError {
  id: string
  label: string
  count: number
}

export interface JapaneseLearningOverview {
  minutesToday: number
  totalMinutes: number
  minutesLast30Days: number
  minutesThisWeek: number
  streakDays: number
  trackedWords: number
  trackedSentences: number
  trackedKana: number
  reviewsToday: number
  accuracy: number | null
  accuracyLast30Days: number | null
  weekly: DailyStudyPoint[]
  skills: SkillSummary[]
  recentActivities: RecentActivity[]
  recurringErrors: RecurringError[]
}

export interface JapaneseStudyRecommendation {
  kind: 'review' | 'lesson' | 'practice'
  skill?: JapaneseActivitySkill
  title: string
  description: string
  reason: string
  recovery?: JapaneseCourseCheckpointRecovery
}

export function recommendJapaneseStudy(
  plan: JapaneseStudyPlan,
  overview: JapaneseLearningOverview,
  checkpointRecovery?: JapaneseCourseCheckpointRecovery | null,
): JapaneseStudyRecommendation {
  if (plan.dueCount > 0) {
    return {
      kind: 'review',
      title: `Revise ${plan.dueCount} ${plan.dueCount === 1 ? 'item vencido' : 'itens vencidos'}`,
      description: 'Comece pelo que o SRS identificou como pronto para recuperação.',
      reason: 'Prioridade baseada nos cartões com revisão vencida.',
    }
  }

  if (checkpointRecovery) {
    const skillLabels = {
      comprehension: 'compreensão',
      vocabulary: 'vocabulário',
      grammar: 'gramática',
    }
    const recommendationSkill: JapaneseActivitySkill = checkpointRecovery.skills[0] === 'comprehension'
      ? 'reading'
      : checkpointRecovery.skills[0] ?? 'reading'
    const recoveryAreas = checkpointRecovery.skills.map((skill) => skillLabels[skill]).join(' e ')
    return {
      kind: 'lesson',
      skill: recommendationSkill,
      title: `Retome ${checkpointRecovery.lessonTitle}`,
      description: `O checkpoint de “${checkpointRecovery.unitTitle}” apontou dificuldade em ${recoveryAreas}. Abra esta lição para retomar o conteúdo.`,
      reason: 'Sugestão baseada em uma resposta incorreta ainda sem retomada.',
      recovery: checkpointRecovery,
    }
  }

  if (overview.recentActivities.length === 0 && overview.reviewsToday === 0) {
    return {
      kind: 'lesson',
      title: 'Comece por uma lição N5',
      description: 'Leia e escute uma história curta antes de praticar as habilidades.',
      reason: 'Ainda não há histórico suficiente para personalizar a próxima atividade.',
    }
  }

  const newItems = plan.newHiraganaCount + plan.newWordCount + plan.newSentenceCount
  if (newItems > 0) {
    return {
      kind: 'review',
      title: `Aprenda ${newItems} ${newItems === 1 ? 'item novo' : 'itens novos'}`,
      description: 'Conheça novos itens em uma sessão de recuperação ativa.',
      reason: 'Não há revisões vencidas; há conteúdo novo dentro do limite diário.',
    }
  }

  const weakSkill = overview.skills
    .filter((skill) => skill.accuracy !== null && skill.accuracy < 70)
    .sort((left, right) => (left.accuracy ?? 100) - (right.accuracy ?? 100))[0]

  if (weakSkill) {
    return {
      kind: 'practice',
      skill: weakSkill.skill,
      title: `Reforce ${weakSkill.label.toLocaleLowerCase('pt-BR')}`,
      description: `O histórico registra ${weakSkill.accuracy}% de acerto nessa habilidade.`,
      reason: 'Sugestão por desempenho recente; continue usando sua própria avaliação para ajustar a prática.',
    }
  }

  const parallelSkills: JapaneseActivitySkill[] = ['listening', 'pronunciation', 'conversation', 'writing']
  const nextSkill = [...overview.skills]
    .filter((skill) => parallelSkills.includes(skill.skill))
    .sort((left, right) => left.sessions - right.sessions || parallelSkills.indexOf(left.skill) - parallelSkills.indexOf(right.skill))[0]

  return nextSkill
    ? {
        kind: 'practice',
        skill: nextSkill.skill,
        title: `Pratique ${nextSkill.label.toLocaleLowerCase('pt-BR')}`,
        description: 'Equilibre leitura e vocabulário com uma habilidade de produção ou escuta.',
        reason: 'Sugestão por equilíbrio entre as habilidades praticadas.',
      }
    : {
        kind: 'lesson',
        title: 'Continue pela lição N5',
        description: 'Leia e escute mais uma história curta em contexto.',
        reason: 'A lição é a próxima etapa disponível no currículo atual.',
      }
}

const activitySkillLabels = new Map(JAPANESE_SKILLS.map(({ id, label }) => [id, label]))

export const localDateKey = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

const startOfLocalDay = (date: Date): Date => {
  const day = new Date(date)
  day.setHours(0, 0, 0, 0)
  return day
}

export function appendLearningActivity(
  data: JapaneseLearningData,
  activity: JapaneseActivityEvent,
): JapaneseLearningData {
  return { ...data, activities: [...(data.activities ?? []), activity].slice(-2000) }
}

export function createActivityEvent(
  input: {
    skill: JapaneseActivitySkill
    kind: JapaneseActivityKind
    label: string
    durationSeconds?: number
    correct?: boolean
  },
  now = new Date(),
): JapaneseActivityEvent {
  return {
    id: `${input.kind}-${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    skill: input.skill,
    kind: input.kind,
    label: input.label,
    occurredAt: now.toISOString(),
    durationSeconds: Math.max(0, Math.floor(input.durationSeconds ?? 0)),
    ...(input.correct === undefined ? {} : { correct: input.correct }),
  }
}

export function buildJapaneseOverview(data: JapaneseLearningData, now = new Date()): JapaneseLearningOverview {
  const activities = data.activities ?? []
  const todayKey = localDateKey(now)
  const thirtyDaysAgo = now.getTime() - 30 * 24 * 60 * 60 * 1000
  const totalSeconds = activities.reduce((sum, event) => sum + event.durationSeconds, 0)
  const lastThirtyDays = activities.filter((event) => {
    const occurredAt = new Date(event.occurredAt).getTime()
    return occurredAt >= thirtyDaysAgo && occurredAt <= now.getTime()
  })
  const recentReviews = data.reviews.filter((event) => {
    const reviewedAt = new Date(event.reviewedAt).getTime()
    return reviewedAt >= thirtyDaysAgo && reviewedAt <= now.getTime()
  })
  const todaySeconds = activities
    .filter((event) => localDateKey(new Date(event.occurredAt)) === todayKey)
    .reduce((sum, event) => sum + event.durationSeconds, 0)

  const activeDays = new Set(
    activities
      .filter((event) => event.durationSeconds > 0)
      .map((event) => localDateKey(new Date(event.occurredAt))),
  )
  const today = startOfLocalDay(now)
  let streakStart = today
  if (!activeDays.has(todayKey)) {
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    if (activeDays.has(localDateKey(yesterday))) streakStart = yesterday
  }
  let streakDays = 0
  for (let offset = 0; ; offset += 1) {
    const day = new Date(streakStart)
    day.setDate(day.getDate() - offset)
    if (!activeDays.has(localDateKey(day))) break
    streakDays += 1
  }

  const weekly = Array.from({ length: 7 }, (_, index) => {
    const date = startOfLocalDay(now)
    date.setDate(date.getDate() - (6 - index))
    const key = localDateKey(date)
    const events = activities.filter((event) => localDateKey(new Date(event.occurredAt)) === key)
    const reviews = data.reviews.filter((event) => localDateKey(new Date(event.reviewedAt)) === key).length
    return {
      date: key,
      label: new Intl.DateTimeFormat('pt-BR', { weekday: 'short' }).format(date).replace('.', ''),
      minutes: Math.round(events.reduce((sum, event) => sum + event.durationSeconds, 0) / 60),
      reviews,
    }
  })

  const trackedItems = Object.keys(data.cards).flatMap((id) => {
    const item = REVIEW_ITEMS_BY_ID.get(id)
    return item ? [item] : []
  })
  const trackedWords = new Set(
    trackedItems.flatMap((item) => (item.kind === 'word' ? [wordContentKey(item.word)] : [])),
  ).size
  const trackedSentences = trackedItems.filter((item) => item.kind === 'sentence').length
  const trackedKana = trackedItems.filter((item) => item.kind === 'hiragana').length
  const reviewsToday = data.reviews.filter((event) => localDateKey(new Date(event.reviewedAt)) === todayKey).length
  const accuracy = data.reviews.length
    ? Math.round((data.reviews.filter((event) => event.correct).length / data.reviews.length) * 100)
    : null
  const accuracyLast30Days = recentReviews.length
    ? Math.round((recentReviews.filter((event) => event.correct).length / recentReviews.length) * 100)
    : null

  const skills = JAPANESE_SKILLS.map(({ id, label }) => {
    const reviewEvents = data.reviews.filter((event) => {
      if (id === 'kana') return event.kind === 'hiragana'
      if (id === 'vocabulary') return event.kind === 'word'
      if (id === 'reading') return event.kind === 'sentence'
      return false
    })
    const activityEvents = activities.filter((event) => event.skill === id && event.kind !== 'review')
    const scoredActivities = activityEvents.filter((event) => event.correct !== undefined)
    const hasReviewEvents = id === 'kana' || id === 'vocabulary' || id === 'reading'
    const scored = hasReviewEvents ? [...reviewEvents, ...scoredActivities] : scoredActivities
    const correctCount = scored.filter((event) => event.correct).length
    const eventCount = hasReviewEvents ? reviewEvents.length + activityEvents.length : activityEvents.length
    const seconds = activities
      .filter((event) => event.skill === id)
      .reduce((sum, event) => sum + event.durationSeconds, 0)
    return {
      skill: id,
      label,
      sessions: eventCount,
      evaluations: scored.length,
      accuracy: scored.length ? Math.round((correctCount / scored.length) * 100) : null,
      minutes: Math.round(seconds / 60),
    }
  })

  const recentActivities = [...activities]
    .sort((left, right) => right.occurredAt.localeCompare(left.occurredAt))
    .slice(0, 6)
    .map((event) => ({ id: event.id, label: event.label, occurredAt: event.occurredAt, skill: event.skill }))

  const errorCounts = new Map<string, number>()
  const cutoff = now.getTime() - 30 * 24 * 60 * 60 * 1000
  data.reviews.forEach((event) => {
    if (event.correct || new Date(event.reviewedAt).getTime() < cutoff) return
    errorCounts.set(event.itemId, (errorCounts.get(event.itemId) ?? 0) + 1)
  })
  const recurringErrors = [...errorCounts.entries()]
    .filter(([, count]) => count > 1)
    .sort(([, left], [, right]) => right - left)
    .slice(0, 3)
    .flatMap(([id, count]) => {
      const item = REVIEW_ITEMS_BY_ID.get(id)
      if (!item) return []
      return [{
        id,
        label: item.kind === 'hiragana' ? item.letter.char : item.kind === 'sentence' ? item.sentence.japanese : item.word.japanese,
        count,
      }]
    })

  return {
    minutesToday: Math.round(todaySeconds / 60),
    totalMinutes: Math.round(totalSeconds / 60),
    minutesLast30Days: Math.round(lastThirtyDays.reduce((sum, event) => sum + event.durationSeconds, 0) / 60),
    minutesThisWeek: weekly.reduce((sum, day) => sum + day.minutes, 0),
    streakDays,
    trackedWords,
    trackedSentences,
    trackedKana,
    reviewsToday,
    accuracy,
    accuracyLast30Days,
    weekly,
    skills,
    recentActivities,
    recurringErrors,
  }
}

export const getJapaneseSkillLabel = (skill: JapaneseActivitySkill): string =>
  activitySkillLabels.get(skill) ?? skill
