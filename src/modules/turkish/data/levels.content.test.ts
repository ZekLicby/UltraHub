import { describe, expect, it } from 'vitest'
import { TURKISH_LEVELS } from './levels'

const alphabet = TURKISH_LEVELS.flatMap((level) => level.books).find((book) => book.id === 'alphabet')!

describe('alphabet book content', () => {
  it('has written content for chapters 1 to 7', () => {
    for (const chapter of alphabet.chapters.slice(0, 7)) {
      expect(chapter.content).toBeDefined()
    }
  })

  it('classifies the 8 vowels in the table of chapter 3', () => {
    const table = alphabet.chapters[2].content?.blocks.find((block) => block.type === 'table')
    expect(table?.type === 'table' && table.rows).toHaveLength(8)
  })

  it('has a sound table with the 29 letters in chapter 5', () => {
    const table = alphabet.chapters[4].content?.blocks.find((block) => block.type === 'table')
    expect(table?.type === 'table' && table.rows).toHaveLength(29)
  })

  it('registers the sources of every written chapter', () => {
    for (const chapter of alphabet.chapters.filter((item) => item.content)) {
      expect(chapter.content?.sources?.length).toBeGreaterThan(0)
      expect(chapter.content?.objective).toBeTruthy()
    }
  })

  it('lists the 29 letters in the table of chapter 2', () => {
    const table = alphabet.chapters[1].content?.blocks.find((block) => block.type === 'table')
    expect(table?.type === 'table' && table.rows).toHaveLength(29)
  })

  it('keeps written chapters marked as under review', () => {
    for (const chapter of alphabet.chapters.filter((item) => item.content)) {
      expect(chapter.content?.inReview).toBe(true)
    }
  })

  it('gives every example a translation', () => {
    for (const chapter of alphabet.chapters.filter((item) => item.content)) {
      for (const block of chapter.content!.blocks) {
        if (block.type === 'example') {
          expect(block.translation.trim(), `${chapter.id}: ${block.foreign}`).not.toBe('')
        }
      }
    }
  })

  it('explains the three contexts of the soft g in chapter 5', () => {
    const table = alphabet.chapters[4].content?.blocks.find((block) => block.type === 'table' && block.caption.includes('Ğ'))
    expect(table?.type === 'table' && table.rows).toHaveLength(3)
  })

  it('does not leave placeholder text in written chapters', () => {
    for (const chapter of alphabet.chapters.filter((item) => item.content)) {
      expect(JSON.stringify(chapter.content).toLowerCase()).not.toContain('lorem')
    }
  })
})
