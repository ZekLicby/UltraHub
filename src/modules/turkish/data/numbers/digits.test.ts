import { describe, expect, it } from 'vitest'
import { TURKISH_LEVELS } from '../levels'
import { TURKISH_DIGITS } from './digits'

const numbers = TURKISH_LEVELS.flatMap((level) => level.books).find((book) => book.id === 'numbers')!

describe('turkish digits', () => {
  it('covers 0 to 9 in order with unique words', () => {
    expect(TURKISH_DIGITS.map((digit) => digit.value)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
    expect(new Set(TURKISH_DIGITS.map((digit) => digit.word)).size).toBe(10)
  })

  it('gives every digit a pronunciation and an approximation', () => {
    for (const digit of TURKISH_DIGITS) {
      expect(digit.ipa, digit.word).toMatch(/^\/.+\/$/)
      expect(digit.approximation.trim(), digit.word).not.toBe('')
    }
  })
})

describe('numbers book', () => {
  it('is available and has the chapter about 0 to 9', () => {
    expect(numbers.comingSoon).toBeUndefined()
    expect(numbers.chapters.map((chapter) => chapter.title)).toEqual(['Os números de 0 a 9'])
  })

  it('lists the ten digits with audio in the table of chapter 1', () => {
    const table = numbers.chapters[0].content.blocks.find((block) => block.type === 'table')
    expect(table?.type === 'table' && table.rows).toHaveLength(10)
    expect(JSON.stringify(table)).toContain('"audio":true')
  })

  it('registers https sources and keeps the chapter under review without placeholder text', () => {
    const content = numbers.chapters[0].content
    expect(content.inReview).toBe(true)
    expect(content.sources!.length).toBeGreaterThan(0)
    for (const source of content.sources!) expect(source.url, source.label).toMatch(/^https:\/\//)
    expect(JSON.stringify(content).toLowerCase()).not.toContain('lorem')
  })
})
