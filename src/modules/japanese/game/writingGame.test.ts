import { describe, expect, it } from 'vitest'
import { WRITING_GAME_PROMPTS } from './writingGame'

describe('writing game prompts', () => {
  it('provides visual prompts for vocabulary active recall', () => {
    expect(WRITING_GAME_PROMPTS.map(({ cue }) => cue)).toEqual(['dog', 'cat', 'water'])
    expect(WRITING_GAME_PROMPTS.map(({ reading }) => reading)).toEqual(['いぬ', 'ねこ', 'みず'])
  })

  it('keeps each answer connected to kanji, meaning, and a contextual sentence', () => {
    for (const prompt of WRITING_GAME_PROMPTS) {
      expect(prompt.accessibleDescription).toContain('Ilustração')
      expect(prompt.kanji).not.toBe('')
      expect(prompt.meaning).not.toBe('')
      expect(prompt.example).toContain(prompt.kanji)
      expect(prompt.exampleMeaning).not.toBe('')
    }
  })

  it('does not include romaji in the prompt data', () => {
    expect(WRITING_GAME_PROMPTS.every((prompt) => !('romaji' in prompt))).toBe(true)
  })
})
