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

  it('gives every reference a known role and no repeated label inside a chapter', () => {
    for (const chapter of alphabet.chapters) {
      const sources = chapter.content.sources ?? []
      expect(new Set(sources.map((source) => source.label)).size, chapter.id).toBe(sources.length)
      for (const source of sources) expect(['supports', 'to-verify']).toContain(source.role)
    }
  })

  it('lists only what supported the writing as support, and the rest as to verify', () => {
    const supports = (id: string) => alphabet.chapters.find((chapter) => chapter.id === id)!.content.sources!.filter((source) => source.role === 'supports')
    expect(supports('chapter-5').map((source) => source.label)).toEqual([expect.stringContaining('Wikipedia')])
    expect(supports('chapter-6').map((source) => source.label)).toEqual([expect.stringContaining('Wikipedia')])
    for (const id of ['chapter-1', 'chapter-2', 'chapter-3', 'chapter-4', 'chapter-7']) expect(supports(id)).toHaveLength(0)
  })

  it('does not repeat the same list in every chapter', () => {
    const lists = alphabet.chapters.map((chapter) => chapter.content.sources!.map((source) => source.label).join('|'))
    expect(new Set(lists).size).toBeGreaterThan(3)
  })

  it('has links that open with https', () => {
    for (const chapter of alphabet.chapters) {
      for (const source of chapter.content.sources!) expect(source.url, source.label).toMatch(/^https:\/\//)
    }
  })
})
