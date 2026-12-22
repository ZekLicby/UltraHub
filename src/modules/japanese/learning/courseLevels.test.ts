import { describe, expect, it } from 'vitest'
import { JAPANESE_AVAILABLE_CURRICULA, JAPANESE_COURSE_LEVELS } from '../data/curriculumLevels'
import { JAPANESE_N5_CURRICULUM } from '../data/curriculum'
import { JAPANESE_COURSE_LESSONS } from '../data/courseLessons'
import { JAPANESE_KANA_COURSE_LESSONS } from '../data/kanaCourse'
import { JAPANESE_N4_UNIT_CHECKPOINTS } from '../data/unitCheckpointsN4'
import { getNextJapaneseCourseStep, isJapaneseCourseLessonUnlocked, isJapaneseCourseLevelUnlocked, type JapaneseCourseProgress } from './courseProgress'

const emptyProgress: JapaneseCourseProgress = {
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

const completedN5Progress: JapaneseCourseProgress = {
  ...emptyProgress,
  completedLessonIds: JAPANESE_COURSE_LESSONS.filter((lesson) => lesson.level === 'N5').map((lesson) => lesson.id),
  completedKanaLessonIds: JAPANESE_KANA_COURSE_LESSONS.map((lesson) => lesson.id),
  checkpointAttempts: Object.fromEntries(JAPANESE_N5_CURRICULUM.units.map((unit) => [unit.id, [{
    id: `attempt-${unit.id}`,
    completedAt: '2026-12-02T12:00:00.000Z',
    answers: [{
      questionId: `question-${unit.id}`,
      skill: 'comprehension',
      selectedOptionId: 'correct',
      correct: true,
      lessonId: unit.lessonIds[0],
    }],
  }]])),
}

describe('Japanese JLPT course levels', () => {
  it('lists N5 and N4 as available while keeping N3 to N1 planned', () => {
    expect(JAPANESE_COURSE_LEVELS.map(({ level, status }) => [level, status])).toEqual([
      ['N5', 'available'],
      ['N4', 'available'],
      ['N3', 'planned'],
      ['N2', 'planned'],
      ['N1', 'planned'],
    ])
    expect(JAPANESE_AVAILABLE_CURRICULA.map(({ level }) => level)).toEqual(['N5', 'N4'])
  })

  it('provides ten N4 units with two lessons and a three-skill checkpoint each', () => {
    const n4 = JAPANESE_AVAILABLE_CURRICULA.find((curriculum) => curriculum.level === 'N4')
    const n4Lessons = JAPANESE_COURSE_LESSONS.filter((lesson) => lesson.level === 'N4')

    expect(n4?.units).toHaveLength(10)
    expect(n4Lessons).toHaveLength(20)
    expect(JAPANESE_N4_UNIT_CHECKPOINTS).toHaveLength(10)
    n4?.units.forEach((unit) => {
      expect(unit.lessonIds).toHaveLength(2)
      const checkpoint = JAPANESE_N4_UNIT_CHECKPOINTS.find((entry) => entry.unitId === unit.id)
      expect(checkpoint?.questions).toHaveLength(3)
      expect(new Set(checkpoint?.questions.map((question) => question.skill))).toEqual(new Set(['comprehension', 'vocabulary', 'grammar']))
      expect(checkpoint?.questions.every((question) => unit.lessonIds.includes(question.lessonId))).toBe(true)
    })
  })

  it('unlocks N4 only after the complete N5 course and starts at the first N4 lesson', () => {
    expect(isJapaneseCourseLevelUnlocked('N4', emptyProgress)).toBe(false)
    expect(getNextJapaneseCourseStep(emptyProgress)).not.toEqual({ kind: 'lesson', id: 'n4-past-experience' })

    expect(isJapaneseCourseLevelUnlocked('N4', completedN5Progress)).toBe(true)
    expect(getNextJapaneseCourseStep(completedN5Progress)).toEqual({ kind: 'lesson', id: 'n4-past-experience' })
    expect(isJapaneseCourseLessonUnlocked('n4-past-experience', completedN5Progress)).toBe(true)
    expect(isJapaneseCourseLessonUnlocked('n4-occasional-routines', completedN5Progress)).toBe(false)
  })
})
