import { describe, expect, it } from 'vitest'
import { turkishDetailPages, turkishPaths } from '../../../navigation/pages'
import { TURKISH_LEVELS } from './levels'

const books = TURKISH_LEVELS.flatMap((level) => level.books)

describe('turkish levels', () => {
  it('gives every level a unique id, a title and at least one book', () => {
    expect(new Set(TURKISH_LEVELS.map((level) => level.id)).size).toBe(TURKISH_LEVELS.length)
    for (const level of TURKISH_LEVELS) {
      expect(level.title).not.toBe('')
      expect(level.books.length).toBeGreaterThan(0)
    }
  })

  it('gives every book a unique id', () => {
    expect(new Set(books.map((book) => book.id)).size).toBe(books.length)
  })

  it('gives every available book at least one chapter and every coming soon book none', () => {
    for (const book of books) {
      if (book.comingSoon) expect(book.chapters).toHaveLength(0)
      else expect(book.chapters.length).toBeGreaterThan(0)
    }
  })

  it('writes content for every chapter of the available books', () => {
    for (const book of books.filter((item) => !item.comingSoon)) {
      for (const chapter of book.chapters) expect(chapter.content.blocks.length, `${book.id}/${chapter.id}`).toBeGreaterThan(0)
    }
  })

  it('keeps the coming soon books out of the routes', () => {
    const soon = books.filter((book) => book.comingSoon)
    expect(soon.length).toBeGreaterThan(0)
    for (const book of soon) expect(turkishDetailPages.some((page) => page.path === turkishPaths.book(book.id))).toBe(false)
  })

  it('gives every chapter a unique id inside its book', () => {
    for (const book of books) {
      expect(new Set(book.chapters.map((chapter) => chapter.id)).size).toBe(book.chapters.length)
    }
  })

  it('has the seven chapters of the alphabet book in order', () => {
    const alphabet = books.find((book) => book.id === 'alphabet')
    expect(alphabet?.chapters.map((chapter) => chapter.title)).toEqual([
      'Introdução ao alfabeto turco',
      'As 29 letras do alfabeto',
      'Vogais turcas',
      'Consoantes turcas',
      'Pronúncia e fonética',
      'Regras ortográficas e caracteres especiais',
      'Formação de sílabas e leitura',
    ])
  })
})
