export type StoredBookStatus = 'reading' | 'done'

export type BookStatuses = Partial<Record<string, StoredBookStatus>>

export const BOOKS_STORAGE_KEY = 'ultrahub-turkish-books'

export function readBookStatuses(): BookStatuses {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(BOOKS_STORAGE_KEY) ?? '{}')
    if (!stored || typeof stored !== 'object') return {}
    return Object.fromEntries(Object.entries(stored).filter(([, status]) => status === 'reading' || status === 'done'))
  } catch {
    return {}
  }
}

export function saveBookStatus(bookId: string, status: StoredBookStatus): void {
  try {
    localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify({ ...readBookStatuses(), [bookId]: status }))
  } catch {
    return
  }
}
