import { afterEach, describe, expect, it, vi } from 'vitest'
import illustrations from '../data/writing/illustrations.svg?raw'
import diagrams from '../data/writing/kanjivg.json'
import { WRITING_TOPICS } from '../data/writingVocabulary'
import { JAPANESE_PROGRESS_STORAGE_KEY } from '../learning/progress'
import {
  matchesWritingAnswer, mixedTopic, nextUnfinishedWord, registerWritingSession, writingVocabulary,
} from './writingGame'

const body = WRITING_TOPICS[0]
const animals = WRITING_TOPICS[1]

describe('writing workbook', () => {
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it('opens on body parts, keeps the original prompts and offers ten complete topics', () => {
    expect(WRITING_TOPICS).toHaveLength(10)
    expect(WRITING_TOPICS.every(topic => topic.words.length === 14)).toBe(true)
    expect(body.words.slice(0, 4).map(word => word.reading)).toEqual(['あたま', 'かみ', 'め', 'はな'])
    expect(animals.words[0].spelling).toBe('犬')
    expect(writingVocabulary.map(word => word.reading)).toEqual(expect.arrayContaining(['いぬ', 'ねこ', 'みず']))
    expect(new Set(writingVocabulary.map(word => word.cue)).size).toBe(140)
    expect(new Set(writingVocabulary.map(word => word.spelling)).size).toBe(140)
  })

  it('has a picture, an example and ordered paths for every writable character', () => {
    const paths: Record<string, string[]> = diagrams.strokes
    for (const word of writingVocabulary) {
      expect(illustrations).toContain(`<symbol id="${word.cue}"`)
      expect(word.example).toContain(word.spelling)
      expect(word.meaning && word.translation && word.romaji).toBeTruthy()
      for (const char of word.reading + word.spelling) {
        expect(paths[char]?.length, char).toBeGreaterThan(0)
        expect(paths[char].every(path => path.startsWith('M'))).toBe(true)
      }
    }
    expect([...'あたま目'].map(char => paths[char].length)).toEqual([3, 4, 3, 5])
  })

  it('draws a full mixed session without replacing words or changing the catalog', () => {
    const original = [...writingVocabulary]
    const mixed = mixedTopic()
    expect(new Set(mixed.words).size).toBe(14)
    expect(mixed.words.every(word => original.includes(word))).toBe(true)
    expect(writingVocabulary).toEqual(original)
  })

  it('accepts typed kana and kanji, normalizes spacing and width, and distinguishes homophones', () => {
    expect(matchesWritingAnswer(' い ぬ　', animals.words[0])).toBe(true)
    expect(matchesWritingAnswer('犬', animals.words[0])).toBe(true)
    expect(matchesWritingAnswer('inu', animals.words[0])).toBe(false)
    expect(matchesWritingAnswer('紙', body.words[1])).toBe(false)
    expect(matchesWritingAnswer('ﾊﾟﾝ', writingVocabulary.find(word => word.reading === 'パン')!)).toBe(true)
  })

  it('skips completed words, wraps to the first unfinished one and finishes exactly at the end', () => {
    const words = body.words.slice(0, 3)
    const first = { [words[1].cue]: 'review' } as const
    expect(nextUnfinishedWord(words, first, 1)).toBe(2)
    const second = { ...first, [words[2].cue]: 'remembered' } as const
    expect(nextUnfinishedWord(words, second, 2)).toBe(0)
    expect(nextUnfinishedWord(words, { ...second, [words[0].cue]: 'remembered' }, 0)).toBe(-1)
  })

  it('logs one writing activity without grading the handwriting or changing review scheduling', () => {
    vi.useFakeTimers()
    const setItem = vi.fn()
    vi.stubGlobal('localStorage', { getItem: () => null, setItem })
    expect(registerWritingSession(body, 'guided', Date.now() - 82100)).toBe(true)
    expect(setItem).toHaveBeenCalledTimes(1)
    expect(setItem.mock.calls[0][0]).toBe(JAPANESE_PROGRESS_STORAGE_KEY)
    const data = JSON.parse(setItem.mock.calls[0][1])
    expect(data.activities).toHaveLength(1)
    expect(data.activities[0]).toMatchObject({ kind: 'writing', skill: 'writing', durationSeconds: 82 })
    expect(data.activities[0]).not.toHaveProperty('correct')
    expect(data.reviews).toEqual([])
    setItem.mockImplementation(() => { throw new Error('Storage unavailable') })
    expect(registerWritingSession(body, 'recall', Date.now())).toBe(false)
  })
})
