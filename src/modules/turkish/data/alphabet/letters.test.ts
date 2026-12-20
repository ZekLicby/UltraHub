import { describe, expect, it } from 'vitest'
import { SORTING_EXAMPLE, SOUND_VALUES, TURKISH_ALPHABET, VOWEL_TRAITS } from './letters'

describe('turkish alphabet', () => {
  it('has 29 letters: 8 vowels and 21 consonants', () => {
    expect(TURKISH_ALPHABET).toHaveLength(29)
    expect(TURKISH_ALPHABET.filter((letter) => letter.kind === 'vowel').map((letter) => letter.upper)).toEqual([
      'A', 'E', 'I', 'İ', 'O', 'Ö', 'U', 'Ü',
    ])
    expect(TURKISH_ALPHABET.filter((letter) => letter.kind === 'consonant')).toHaveLength(21)
  })

  it('follows the standard order, with I before İ', () => {
    expect(TURKISH_ALPHABET.map((letter) => letter.upper).join('')).toBe('ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ')
  })

  it('leaves out Q, W and X', () => {
    const uppers = TURKISH_ALPHABET.map((letter) => letter.upper)
    for (const letter of ['Q', 'W', 'X']) expect(uppers).not.toContain(letter)
  })

  it('pairs each uppercase with its lowercase using Turkish rules', () => {
    for (const { upper, lower } of TURKISH_ALPHABET) {
      expect(lower.toLocaleUpperCase('tr-TR')).toBe(upper)
      expect(upper.toLocaleLowerCase('tr-TR')).toBe(lower)
    }
  })

  it('has unique letters and names', () => {
    expect(new Set(TURKISH_ALPHABET.map((letter) => letter.upper)).size).toBe(29)
    expect(new Set(TURKISH_ALPHABET.map((letter) => letter.name)).size).toBe(29)
  })

  it('describes every vowel exactly once', () => {
    const vowels = TURKISH_ALPHABET.filter((letter) => letter.kind === 'vowel').map((letter) => letter.lower)
    expect(VOWEL_TRAITS.map((item) => item.letter)).toEqual(vowels)
  })

  it('rounds exactly o, ö, u and ü', () => {
    expect(VOWEL_TRAITS.filter((item) => item.rounded).map((item) => item.letter)).toEqual(['o', 'ö', 'u', 'ü'])
  })

  it('describes the sound of every letter', () => {
    expect(Object.keys(SOUND_VALUES).sort()).toEqual(TURKISH_ALPHABET.map((letter) => letter.upper).sort())
  })

  it('keeps the sorting example in Turkish alphabetical order', () => {
    const collator = new Intl.Collator('tr')
    expect([...SORTING_EXAMPLE].sort(collator.compare)).toEqual(SORTING_EXAMPLE)
  })
})
