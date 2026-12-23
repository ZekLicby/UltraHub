import { describe, expect, it } from 'vitest'
import { WRITING_GAME_ROUNDS, WRITING_GAME_WORDS } from './writingGame'

describe('writing game curriculum', () => {
  it('creates one guided practice round for each kana in the words', () => {
    expect(WRITING_GAME_ROUNDS).toHaveLength(6)
    expect(WRITING_GAME_ROUNDS.map(({ character }) => character).join('')).toBe('あたまかみめ')
  })

  it('keeps every writing target connected to a word and a contextual sentence', () => {
    for (const round of WRITING_GAME_ROUNDS) {
      expect(round.word.reading).toContain(round.character)
      expect(round.word.example).toContain(round.word.kanji)
      expect(round.word.meaning).not.toBe('')
      expect(round.word.exampleMeaning).not.toBe('')
    }
  })

  it('does not show romaji in the writing game data', () => {
    expect(WRITING_GAME_WORDS.every((word) => !('romaji' in word))).toBe(true)
  })
})
