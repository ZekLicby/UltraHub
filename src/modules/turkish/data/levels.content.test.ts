import { describe, expect, it } from 'vitest'
import { TURKISH_LEVELS } from './levels'

const alphabet = TURKISH_LEVELS.flatMap((level) => level.books).find((book) => book.id === 'alphabet')!

describe('alphabet book content', () => {
  it('has written content for chapters 1 and 2', () => {
    expect(alphabet.chapters[0].content).toBeDefined()
    expect(alphabet.chapters[1].content).toBeDefined()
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
})
