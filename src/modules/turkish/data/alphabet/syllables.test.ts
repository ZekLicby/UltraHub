import { describe, expect, it } from 'vitest'
import { SIMPLE_SENTENCES, SPECIAL_LETTER_WORDS, SYLLABLE_DIVISIONS, SYLLABLE_STRUCTURES, VOWEL_WORDS } from './syllables'
import { TURKISH_ALPHABET } from './letters'

const vowels = TURKISH_ALPHABET.filter((letter) => letter.kind === 'vowel').map((letter) => letter.lower)
const countVowels = (text: string) => [...text.toLocaleLowerCase('tr-TR')].filter((char) => vowels.includes(char)).length

const all = [
  ...SYLLABLE_STRUCTURES.map((item) => item.example),
  ...SYLLABLE_DIVISIONS,
  ...VOWEL_WORDS.map((item) => item.example),
  ...SPECIAL_LETTER_WORDS.map((item) => item.example),
]

describe('syllable examples', () => {
  it('gives every syllable exactly one vowel', () => {
    for (const item of all) {
      for (const syllable of item.syllables) {
        expect(countVowels(syllable), `${item.word}: ${syllable}`).toBe(1)
      }
    }
  })

  it('uses only turkish letters', () => {
    const letters = TURKISH_ALPHABET.flatMap((letter) => [letter.lower])
    for (const item of all) {
      for (const char of item.word.toLocaleLowerCase('tr-TR')) {
        expect(letters, `${item.word}: ${char}`).toContain(char)
      }
    }
  })

  it('covers the eight vowels and the five special consonant and vowel letters', () => {
    expect(VOWEL_WORDS.map((item) => item.vowel)).toEqual(vowels)
    expect(SPECIAL_LETTER_WORDS).toHaveLength(5)
  })

  it('describes each structure with the right shape', () => {
    for (const item of SYLLABLE_STRUCTURES) {
      const shape = [...item.example.word.toLocaleLowerCase('tr-TR')].map((char) => (vowels.includes(char) ? 'V' : 'C')).join('')
      expect(shape).toBe(item.pattern)
    }
  })

  it('writes sentences with a final period', () => {
    for (const sentence of SIMPLE_SENTENCES) {
      expect(sentence.text.endsWith('.')).toBe(true)
    }
  })
})
