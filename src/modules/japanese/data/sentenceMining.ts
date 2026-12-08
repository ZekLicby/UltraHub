import { JAPANESE_COURSE_LESSONS } from './courseLessons'

export interface JapaneseCourseSentence {
  id: string
  lessonId: string
  lessonTitle: string
  japanese: string
  meaning: string
}

export const japaneseCourseSentenceId = (lessonId: string, japanese: string): string =>
  `sentence:${lessonId}:${encodeURIComponent(japanese)}`

export const JAPANESE_COURSE_SENTENCES: JapaneseCourseSentence[] =
  JAPANESE_COURSE_LESSONS.flatMap((lesson) => lesson.grammarExamples.map((example) => ({
    id: japaneseCourseSentenceId(lesson.id, example.japanese),
    lessonId: lesson.id,
    lessonTitle: lesson.title,
    japanese: example.japanese,
    meaning: example.portuguese,
  })))
