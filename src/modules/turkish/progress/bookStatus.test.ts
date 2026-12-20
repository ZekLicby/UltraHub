import { beforeEach, describe, expect, it, vi } from 'vitest'
import { BOOKS_STORAGE_KEY, readBookStatuses, saveBookStatus } from './bookStatus'

const store = new Map<string, string>()

beforeEach(() => {
  store.clear()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  })
})

describe('book statuses', () => {
  it('keeps the status of each book', () => {
    saveBookStatus('alphabet', 'done')
    saveBookStatus('greetings', 'reading')
    expect(readBookStatuses()).toEqual({ alphabet: 'done', greetings: 'reading' })
  })

  it('ignores invalid stored content', () => {
    store.set(BOOKS_STORAGE_KEY, 'not json')
    expect(readBookStatuses()).toEqual({})
    store.set(BOOKS_STORAGE_KEY, JSON.stringify({ alphabet: 'other', greetings: 'done' }))
    expect(readBookStatuses()).toEqual({ greetings: 'done' })
  })
})
