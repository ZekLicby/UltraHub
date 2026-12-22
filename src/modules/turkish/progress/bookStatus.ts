import type { StudyStatus } from '../../../components/studyStatus'
import type { TurkishBook } from '../data/levels'

export type StoredChapterStatus = Exclude<StudyStatus, 'new'>

export type ChapterStatuses = Partial<Record<string, StoredChapterStatus>>

export const CHAPTERS_STORAGE_KEY = 'ultrahub-turkish-chapters'

const chapterKey = (bookId: string, chapterId: string) => `${bookId}/${chapterId}`

export function readChapterStatuses(): ChapterStatuses {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(CHAPTERS_STORAGE_KEY) ?? '{}')
    if (!stored || typeof stored !== 'object') return {}
    return Object.fromEntries(Object.entries(stored).filter(([, status]) => status === 'reading' || status === 'done'))
  } catch {
    return {}
  }
}

export function saveChapterStatus(bookId: string, chapterId: string, status: StoredChapterStatus): void {
  try {
    localStorage.setItem(
      CHAPTERS_STORAGE_KEY,
      JSON.stringify({ ...readChapterStatuses(), [chapterKey(bookId, chapterId)]: status }),
    )
  } catch {
    return
  }
}

export function resetBooksProgress(bookIds: string[]): void {
  try {
    const kept = Object.fromEntries(
      Object.entries(readChapterStatuses()).filter(([key]) => !bookIds.some((bookId) => key.startsWith(`${bookId}/`))),
    )
    localStorage.setItem(CHAPTERS_STORAGE_KEY, JSON.stringify(kept))
  } catch {
    return
  }
}

export function resetBookProgress(bookId: string): void {
  resetBooksProgress([bookId])
}

export function hasBooksProgress(bookIds: string[], statuses: ChapterStatuses): boolean {
  return Object.keys(statuses).some((key) => bookIds.some((bookId) => key.startsWith(`${bookId}/`)))
}

export function getChapterStatus(statuses: ChapterStatuses, bookId: string, chapterId: string): StudyStatus {
  return statuses[chapterKey(bookId, chapterId)] ?? 'new'
}

export function getBookStatus(book: TurkishBook, statuses: ChapterStatuses): StudyStatus {
  const chapters = book.chapters.map((chapter) => getChapterStatus(statuses, book.id, chapter.id))
  if (chapters.every((status) => status === 'new')) return 'new'
  return chapters.every((status) => status === 'done') ? 'done' : 'reading'
}
