import { JAPANESE_N5_CURRICULUM, type JapaneseJlptLevel } from '../data/curriculum'
import { JAPANESE_AVAILABLE_CURRICULA, JAPANESE_CURRICULUMS_BY_LEVEL } from '../data/curriculumLevels'
import { JAPANESE_COURSE_LESSONS } from '../data/courseLessons'
import { JAPANESE_KANA_COURSE_LESSONS } from '../data/kanaCourse'
import { JAPANESE_COURSE_SENTENCES } from '../data/sentenceMining'
import type { JapaneseCheckpointSkill } from '../data/unitCheckpoints'

export const JAPANESE_COURSE_PROGRESS_STORAGE_KEY = 'ultrahub-japanese-course-progress'

export interface JapaneseCourseProgress {
  version: 1
  completedLessonIds: string[]
  completedKanaLessonIds: string[]
  savedVocabulary: string[]
  savedSentenceIds: string[]
  kanaLessonAttempts: Record<string, JapaneseKanaLessonAttempt>
  responses: Record<string, string>
  checkpointAttempts: Record<string, JapaneseCourseCheckpointAttempt[]>
  resolvedCheckpointQuestionIds: string[]
}

export interface JapaneseKanaLessonAttempt {
  attempts: number
  lastCorrect: number
  lastTotal: number
  bestCorrect: number
  completedAt: string | null
}

export interface JapaneseCourseCheckpointAnswer {
  questionId: string
  skill: JapaneseCheckpointSkill
  selectedOptionId: string
  correct: boolean
  lessonId: string
}

export interface JapaneseCourseCheckpointAttempt {
  id: string
  completedAt: string
  answers: JapaneseCourseCheckpointAnswer[]
}

export interface JapaneseCourseCheckpointRecovery {
  unitId: string
  unitTitle: string
  attemptId: string
  completedAt: string
  lessonId: string
  lessonTitle: string
  questionIds: string[]
  skills: JapaneseCheckpointSkill[]
}

const emptyProgress = (): JapaneseCourseProgress => ({
  version: 1,
  completedLessonIds: [],
  completedKanaLessonIds: [],
  savedVocabulary: [],
  savedSentenceIds: [],
  kanaLessonAttempts: {},
  responses: {},
  checkpointAttempts: {},
  resolvedCheckpointQuestionIds: [],
})

const allCourseUnits = () => JAPANESE_AVAILABLE_CURRICULA.flatMap((curriculum) => curriculum.units)
const findCourseUnit = (unitId: string) => allCourseUnits().find((unit) => unit.id === unitId)

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isCheckpointSkill = (value: unknown): value is JapaneseCheckpointSkill =>
  value === 'comprehension' || value === 'vocabulary' || value === 'grammar'

const isCheckpointAnswer = (value: unknown): value is JapaneseCourseCheckpointAnswer => {
  if (!isRecord(value)) return false
  return typeof value.questionId === 'string' &&
    isCheckpointSkill(value.skill) &&
    typeof value.selectedOptionId === 'string' &&
    typeof value.correct === 'boolean' &&
    typeof value.lessonId === 'string'
}

const isCheckpointAttempt = (value: unknown): value is JapaneseCourseCheckpointAttempt => {
  if (!isRecord(value) || !Array.isArray(value.answers)) return false
  return typeof value.id === 'string' &&
    typeof value.completedAt === 'string' &&
    Number.isFinite(new Date(value.completedAt).getTime()) &&
    value.answers.length > 0 &&
    value.answers.every(isCheckpointAnswer)
}

export function readJapaneseCourseProgress(): JapaneseCourseProgress {
  try {
    const stored = localStorage.getItem(JAPANESE_COURSE_PROGRESS_STORAGE_KEY)
    if (!stored) return emptyProgress()
    const parsed: unknown = JSON.parse(stored)
    if (!isRecord(parsed) || parsed.version !== 1) return emptyProgress()
    const completedLessonIds = Array.isArray(parsed.completedLessonIds)
      ? parsed.completedLessonIds.filter((id): id is string => typeof id === 'string')
      : []
    const knownVocabulary = new Set(JAPANESE_COURSE_LESSONS.flatMap((lesson) => lesson.vocabulary.map((word) => word.japanese)))
    const savedVocabulary = Array.isArray(parsed.savedVocabulary)
      ? [...new Set(parsed.savedVocabulary.filter((word): word is string => typeof word === 'string' && knownVocabulary.has(word)))]
      : []
    const knownSentenceIds = new Set(JAPANESE_COURSE_SENTENCES.map((sentence) => sentence.id))
    const savedSentenceIds = Array.isArray(parsed.savedSentenceIds)
      ? [...new Set(parsed.savedSentenceIds.filter((id): id is string => typeof id === 'string' && knownSentenceIds.has(id)))]
      : []
    const knownKanaLessonIds = new Set(JAPANESE_KANA_COURSE_LESSONS.map((lesson) => lesson.id))
    const kanaLessonAttempts = isRecord(parsed.kanaLessonAttempts)
      ? Object.fromEntries(Object.entries(parsed.kanaLessonAttempts)
        .flatMap(([lessonId, attempt]) => {
          if (!knownKanaLessonIds.has(lessonId) || !isRecord(attempt)) return []
          const attempts = Number(attempt.attempts)
          const lastCorrect = Number(attempt.lastCorrect)
          const lastTotal = Number(attempt.lastTotal)
          const bestCorrect = Number(attempt.bestCorrect)
          const completedAt = attempt.completedAt
          if (![attempts, lastCorrect, lastTotal, bestCorrect].every(Number.isFinite)) return []
          return [[lessonId, {
            attempts: Math.max(0, attempts),
            lastCorrect: Math.max(0, lastCorrect),
            lastTotal: Math.max(0, lastTotal),
            bestCorrect: Math.max(0, bestCorrect),
            completedAt: typeof completedAt === 'string' ? completedAt : null,
          } satisfies JapaneseKanaLessonAttempt]]
        }))
      : {}
    const responses = isRecord(parsed.responses)
      ? Object.fromEntries(Object.entries(parsed.responses).filter((entry): entry is [string, string] => typeof entry[1] === 'string'))
      : {}
    const unitIds = new Set(allCourseUnits().map((unit) => unit.id))
    const checkpointAttempts = isRecord(parsed.checkpointAttempts)
      ? Object.fromEntries(Object.entries(parsed.checkpointAttempts)
        .filter(([unitId, attempts]) => unitIds.has(unitId) && Array.isArray(attempts))
        .map(([unitId, attempts]) => [unitId, (attempts as unknown[]).filter(isCheckpointAttempt).slice(-20)]))
      : {}
    const resolvedCheckpointQuestionIds = Array.isArray(parsed.resolvedCheckpointQuestionIds)
      ? [...new Set(parsed.resolvedCheckpointQuestionIds.filter((id): id is string => typeof id === 'string'))].slice(-300)
      : []
    const completedKanaLessonIds = Array.isArray(parsed.completedKanaLessonIds)
      ? [...new Set(parsed.completedKanaLessonIds.filter((id): id is string => knownKanaLessonIds.has(id)))]
      : JAPANESE_KANA_COURSE_LESSONS.flatMap((lesson) => {
        const unit = JAPANESE_N5_CURRICULUM.units.find((candidate) => candidate.id === lesson.unitId)
        const hasLegacyProgress = Boolean(unit && (
          unit.lessonIds.some((id) => completedLessonIds.includes(id)) ||
          checkpointAttempts[lesson.unitId]?.length
        ))
        return hasLegacyProgress ? [lesson.id] : []
      })
    return { version: 1, completedLessonIds, completedKanaLessonIds, savedVocabulary, savedSentenceIds, kanaLessonAttempts, responses, checkpointAttempts, resolvedCheckpointQuestionIds }
  } catch {
    return emptyProgress()
  }
}

export function writeJapaneseCourseProgress(progress: JapaneseCourseProgress): boolean {
  try {
    localStorage.setItem(JAPANESE_COURSE_PROGRESS_STORAGE_KEY, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}

export function completeJapaneseCourseLesson(
  progress: JapaneseCourseProgress,
  lessonId: string,
  response: string,
): JapaneseCourseProgress {
  const completedLessonIds = progress.completedLessonIds.includes(lessonId)
    ? progress.completedLessonIds
    : [...progress.completedLessonIds, lessonId]
  const normalizedResponse = response.trim()
  return {
    ...progress,
    completedLessonIds,
    responses: normalizedResponse ? { ...progress.responses, [lessonId]: normalizedResponse } : progress.responses,
  }
}

export function recordJapaneseKanaLessonAttempt(
  progress: JapaneseCourseProgress,
  lessonId: string,
  correct: number,
  total: number,
  completedAt = new Date(),
): JapaneseCourseProgress {
  if (!JAPANESE_KANA_COURSE_LESSONS.some((lesson) => lesson.id === lessonId) || total <= 0) return progress
  const previous = progress.kanaLessonAttempts[lessonId]
  const normalizedCorrect = Math.max(0, Math.min(total, Math.floor(correct)))
  const passed = normalizedCorrect / total >= 0.8
  const completedKanaLessonIds = passed && !progress.completedKanaLessonIds.includes(lessonId)
    ? [...progress.completedKanaLessonIds, lessonId]
    : progress.completedKanaLessonIds
  return {
    ...progress,
    completedKanaLessonIds,
    kanaLessonAttempts: {
      ...progress.kanaLessonAttempts,
      [lessonId]: {
        attempts: (previous?.attempts ?? 0) + 1,
        lastCorrect: normalizedCorrect,
        lastTotal: total,
        bestCorrect: Math.max(previous?.bestCorrect ?? 0, normalizedCorrect),
        completedAt: passed ? completedAt.toISOString() : previous?.completedAt ?? null,
      },
    },
  }
}

export function saveJapaneseCourseResponse(
  progress: JapaneseCourseProgress,
  lessonId: string,
  response: string,
): JapaneseCourseProgress {
  const responses = { ...progress.responses }
  if (response.trim()) responses[lessonId] = response
  else delete responses[lessonId]
  return { ...progress, responses }
}

export function completeJapaneseCourseCheckpoint(
  progress: JapaneseCourseProgress,
  unitId: string,
  answers: JapaneseCourseCheckpointAnswer[],
  completedAt = new Date(),
): JapaneseCourseProgress {
  const attempt: JapaneseCourseCheckpointAttempt = {
    id: `n5-checkpoint-${unitId}-${completedAt.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    completedAt: completedAt.toISOString(),
    answers,
  }
  return {
    ...progress,
    checkpointAttempts: {
      ...progress.checkpointAttempts,
      [unitId]: [...(progress.checkpointAttempts[unitId] ?? []), attempt].slice(-20),
    },
  }
}

export function getLatestJapaneseCourseCheckpointAttempt(
  unitId: string,
  progress: JapaneseCourseProgress,
): JapaneseCourseCheckpointAttempt | null {
  return progress.checkpointAttempts[unitId]?.at(-1) ?? null
}

const checkpointAnswerKey = (attemptId: string, questionId: string) => `${attemptId}:${questionId}`

export function getJapaneseCourseCheckpointRecoveryRecommendations(
  progress: JapaneseCourseProgress,
  unitId?: string,
): JapaneseCourseCheckpointRecovery[] {
  const resolved = new Set(progress.resolvedCheckpointQuestionIds)
  const units = unitId
    ? allCourseUnits().filter((unit) => unit.id === unitId)
    : allCourseUnits()

  return units.flatMap((unit) => {
    const attempt = getLatestJapaneseCourseCheckpointAttempt(unit.id, progress)
    if (!attempt) return []
    const recommendationsByLesson = new Map<string, JapaneseCourseCheckpointAnswer[]>()
    attempt.answers.forEach((answer) => {
      if (answer.correct || resolved.has(checkpointAnswerKey(attempt.id, answer.questionId))) return
      const errors = recommendationsByLesson.get(answer.lessonId) ?? []
      errors.push(answer)
      recommendationsByLesson.set(answer.lessonId, errors)
    })

    return [...recommendationsByLesson.entries()].flatMap(([lessonId, answers]) => {
      const lesson = JAPANESE_COURSE_LESSONS.find((candidate) => candidate.id === lessonId)
      if (!lesson) return []
      return [{
        unitId: unit.id,
        unitTitle: unit.title,
        attemptId: attempt.id,
        completedAt: attempt.completedAt,
        lessonId,
        lessonTitle: lesson.title,
        questionIds: answers.map((answer) => answer.questionId),
        skills: [...new Set(answers.map((answer) => answer.skill))],
      }]
    })
  }).sort((left, right) => right.completedAt.localeCompare(left.completedAt))
}

export function resolveJapaneseCourseCheckpointRecovery(
  progress: JapaneseCourseProgress,
  recovery: Pick<JapaneseCourseCheckpointRecovery, 'attemptId' | 'questionIds'>,
): JapaneseCourseProgress {
  const resolved = new Set(progress.resolvedCheckpointQuestionIds)
  recovery.questionIds.forEach((questionId) => resolved.add(checkpointAnswerKey(recovery.attemptId, questionId)))
  return { ...progress, resolvedCheckpointQuestionIds: [...resolved].slice(-300) }
}

export type JapaneseCourseNextStep =
  | { kind: 'kana'; id: string; unitId: string }
  | { kind: 'lesson'; id: string }
  | { kind: 'checkpoint'; unitId: string }
  | { kind: 'complete' }

export function isJapaneseCourseLevelUnlocked(level: JapaneseJlptLevel, progress: JapaneseCourseProgress): boolean {
  const curriculumIndex = JAPANESE_AVAILABLE_CURRICULA.findIndex((curriculum) => curriculum.level === level)
  if (curriculumIndex < 0) return false
  return JAPANESE_AVAILABLE_CURRICULA.slice(0, curriculumIndex).every((curriculum) =>
    curriculum.units.every((unit) => getJapaneseCourseUnitProgress(unit.id, progress).isComplete),
  )
}

export function isJapaneseCourseLessonUnlocked(lessonId: string, progress: JapaneseCourseProgress): boolean {
  const target = JAPANESE_COURSE_LESSONS.find((lesson) => lesson.id === lessonId)
  if (!target) return false
  const targetUnit = findCourseUnit(target.unitId)
  if (!targetUnit) return false
  const targetIndex = JAPANESE_COURSE_LESSONS.findIndex((lesson) => lesson.id === lessonId)
  return JAPANESE_COURSE_LESSONS
    .slice(0, targetIndex)
    .every((lesson) => progress.completedLessonIds.includes(lesson.id)) &&
    isJapaneseCourseLevelUnlocked(target.level, progress) &&
    targetUnit.kanaLessonIds.every((id) => progress.completedKanaLessonIds.includes(id)) &&
    targetUnit.prerequisites.every((unitId) => getJapaneseCourseUnitProgress(unitId, progress).isComplete)
}

export function isJapaneseKanaCourseLessonUnlocked(lessonId: string, progress: JapaneseCourseProgress): boolean {
  const targetIndex = JAPANESE_KANA_COURSE_LESSONS.findIndex((lesson) => lesson.id === lessonId)
  if (targetIndex < 0) return false
  const target = JAPANESE_KANA_COURSE_LESSONS[targetIndex]
  const targetUnit = findCourseUnit(target.unitId)
  if (!targetUnit) return false
  return JAPANESE_KANA_COURSE_LESSONS
    .slice(0, targetIndex)
    .every((lesson) => progress.completedKanaLessonIds.includes(lesson.id)) &&
    targetUnit.prerequisites.every((unitId) => getJapaneseCourseUnitProgress(unitId, progress).isComplete)
}

export function isJapaneseCourseCheckpointUnlocked(unitId: string, progress: JapaneseCourseProgress): boolean {
  const unit = findCourseUnit(unitId)
  if (!unit) return false
  const lessonsComplete = unit.lessonIds.every((lessonId) => progress.completedLessonIds.includes(lessonId)) &&
    unit.kanaLessonIds.every((lessonId) => progress.completedKanaLessonIds.includes(lessonId))
  const prerequisitesComplete = unit.prerequisites.every((prerequisite) => getJapaneseCourseUnitProgress(prerequisite, progress).isComplete)
  return lessonsComplete && prerequisitesComplete
}

export function getNextJapaneseCourseStep(
  progress: JapaneseCourseProgress,
  level?: JapaneseJlptLevel,
): JapaneseCourseNextStep {
  const curriculum = level ? JAPANESE_CURRICULUMS_BY_LEVEL.get(level) : undefined
  const curricula = level ? curriculum ? [curriculum] : [] : JAPANESE_AVAILABLE_CURRICULA
  for (const currentCurriculum of curricula) {
    if (!isJapaneseCourseLevelUnlocked(currentCurriculum.level, progress)) continue
    for (const unit of currentCurriculum.units) {
      const nextKanaLessonId = unit.kanaLessonIds.find((lessonId) => !progress.completedKanaLessonIds.includes(lessonId))
      if (nextKanaLessonId) return { kind: 'kana', id: nextKanaLessonId, unitId: unit.id }
      const nextLessonId = unit.lessonIds.find((lessonId) => !progress.completedLessonIds.includes(lessonId))
      if (nextLessonId) return { kind: 'lesson', id: nextLessonId }
      if (!progress.checkpointAttempts[unit.id]?.length) return { kind: 'checkpoint', unitId: unit.id }
    }
  }
  return { kind: 'complete' }
}

export function getNextJapaneseCourseLessonId(progress: JapaneseCourseProgress): string | null {
  const nextStep = getNextJapaneseCourseStep(progress)
  return nextStep.kind === 'lesson' ? nextStep.id : null
}

export function getJapaneseCourseUnitProgress(unitId: string, progress: JapaneseCourseProgress) {
  const unit = findCourseUnit(unitId)
  if (!unit) return { completed: 0, total: 0, lessonCompleted: 0, lessonTotal: 0, kanaCompleted: 0, kanaTotal: 0, checkpointComplete: false, latestCheckpoint: null, isComplete: false }
  const lessonCompleted = unit.lessonIds.filter((lessonId) => progress.completedLessonIds.includes(lessonId)).length
  const kanaCompleted = unit.kanaLessonIds.filter((lessonId) => progress.completedKanaLessonIds.includes(lessonId)).length
  const completed = lessonCompleted + kanaCompleted
  const total = unit.lessonIds.length + unit.kanaLessonIds.length
  const latestCheckpoint = getLatestJapaneseCourseCheckpointAttempt(unitId, progress)
  const checkpointComplete = latestCheckpoint !== null
  return {
    completed,
    total,
    lessonCompleted,
    lessonTotal: unit.lessonIds.length,
    kanaCompleted,
    kanaTotal: unit.kanaLessonIds.length,
    checkpointComplete,
    latestCheckpoint,
    isComplete: completed === total && checkpointComplete,
  }
}

export function getCompletedJapaneseCourseVocabulary(progress: JapaneseCourseProgress): ReadonlySet<string> {
  const completed = new Set(progress.completedLessonIds)
  return new Set([
    ...progress.savedVocabulary,
    ...JAPANESE_COURSE_LESSONS
      .filter((lesson) => completed.has(lesson.id))
      .flatMap((lesson) => lesson.vocabulary.map((word) => word.japanese)),
  ])
}

export function saveJapaneseCourseVocabularyForReview(
  progress: JapaneseCourseProgress,
  japanese: string,
): JapaneseCourseProgress {
  const existsInCourse = JAPANESE_COURSE_LESSONS.some((lesson) =>
    lesson.vocabulary.some((word) => word.japanese === japanese),
  )
  if (!existsInCourse || progress.savedVocabulary.includes(japanese)) return progress
  return { ...progress, savedVocabulary: [...progress.savedVocabulary, japanese] }
}

export function getSavedJapaneseCourseSentenceIds(progress: JapaneseCourseProgress): ReadonlySet<string> {
  return new Set(progress.savedSentenceIds)
}

export function saveJapaneseCourseSentenceForReview(
  progress: JapaneseCourseProgress,
  sentenceId: string,
): JapaneseCourseProgress {
  const existsInCourse = JAPANESE_COURSE_SENTENCES.some((sentence) => sentence.id === sentenceId)
  if (!existsInCourse || progress.savedSentenceIds.includes(sentenceId)) return progress
  return { ...progress, savedSentenceIds: [...progress.savedSentenceIds, sentenceId] }
}
