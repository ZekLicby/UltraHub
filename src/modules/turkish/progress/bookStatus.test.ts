import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { TurkishBook } from '../data/levels'
import {
  CHAPTERS_STORAGE_KEY,
  getBookStatus,
  getChapterStatus,
  readChapterStatuses,
  saveChapterStatus,
} from './bookStatus'

const store = new Map<string, string>()

const content = { objective: 'Objetivo', blocks: [] }

const book: TurkishBook = {
  id: 'alphabet',
  title: 'Alfabeto',
  chapters: [
    { id: 'chapter-1', title: 'Um', content },
    { id: 'chapter-2', title: 'Dois', content },
  ],
}

const status = () => getBookStatus(book, readChapterStatuses())

beforeEach(() => {
  store.clear()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  })
})

describe('chapter statuses', () => {
  it('keeps the status of each chapter of each book apart', () => {
    saveChapterStatus('alphabet', 'chapter-1', 'done')
    saveChapterStatus('greetings', 'chapter-1', 'reading')
    const statuses = readChapterStatuses()
    expect(getChapterStatus(statuses, 'alphabet', 'chapter-1')).toBe('done')
    expect(getChapterStatus(statuses, 'greetings', 'chapter-1')).toBe('reading')
    expect(getChapterStatus(statuses, 'alphabet', 'chapter-2')).toBe('new')
  })

  it('ignores invalid stored content', () => {
    store.set(CHAPTERS_STORAGE_KEY, 'not json')
    expect(readChapterStatuses()).toEqual({})
    store.set(CHAPTERS_STORAGE_KEY, JSON.stringify({ 'a/1': 'other', 'a/2': 'done' }))
    expect(readChapterStatuses()).toEqual({ 'a/2': 'done' })
  })
})

describe('book status', () => {
  it('follows the chapters', () => {
    expect(status()).toBe('new')
    saveChapterStatus(book.id, 'chapter-1', 'reading')
    expect(status()).toBe('reading')
    saveChapterStatus(book.id, 'chapter-1', 'done')
    expect(status()).toBe('reading')
    saveChapterStatus(book.id, 'chapter-2', 'done')
    expect(status()).toBe('done')
    saveChapterStatus(book.id, 'chapter-2', 'reading')
    expect(status()).toBe('reading')
  })

  it('stays new for a book without chapters', () => {
    expect(getBookStatus({ ...book, chapters: [] }, {})).toBe('new')
  })

  it('ignores saved chapters that no longer exist in the book', () => {
    saveChapterStatus('alphabet', 'chapter-8', 'done')
    expect(status()).toBe('new')
    saveChapterStatus('alphabet', 'chapter-1', 'done')
    saveChapterStatus('alphabet', 'chapter-2', 'done')
    expect(status()).toBe('done')
  })
})
