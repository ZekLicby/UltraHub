import { shuffle } from '../../../utils/shuffle'
import { WRITING_TOPICS, type WritingTopic, type WritingWord } from '../data/writingVocabulary'
import { appendLearningActivity, createActivityEvent } from '../learning/analytics'
import { readJapaneseLearningData, writeJapaneseLearningData } from '../learning/progress'

export type WritingMode = 'guided' | 'recall'
export type WritingRating = 'practiced' | 'remembered' | 'review'
export type WritingResults = Record<string, WritingRating>
export interface InkStroke {
  cell: number
  path: string
}

export const writingVocabulary = WRITING_TOPICS.flatMap(topic => topic.words)

export function mixedTopic(): WritingTopic {
  return { id: 'mix', title: 'Temas misturados', words: shuffle(writingVocabulary).slice(0, 14) }
}

export function nextUnfinishedWord(words: WritingWord[], results: WritingResults, current: number) {
  const next = words.findIndex((word, index) => index > current && !results[word.cue])
  return next < 0 ? words.findIndex(word => !results[word.cue]) : next
}

export function matchesWritingAnswer(input: string, word: WritingWord) {
  const answer = input.normalize('NFKC').replace(/\s/g, '')
  return answer === word.reading || answer === word.spelling
}

export function registerWritingSession(topic: WritingTopic, mode: WritingMode, startedAt: number) {
  const now = new Date()
  const event = createActivityEvent({
    skill: 'writing',
    kind: 'writing',
    label: `${mode === 'guided' ? 'Escrita guiada' : 'Escrita de memória'} · ${topic.title}`,
    durationSeconds: (now.getTime() - startedAt) / 1000,
  }, now)
  return writeJapaneseLearningData(appendLearningActivity(readJapaneseLearningData(), event))
}
