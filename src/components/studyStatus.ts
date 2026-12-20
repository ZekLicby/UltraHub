import { Book, BookOpen, Check, type LucideIcon } from 'lucide-react'
import type { ColorName } from '../tokens'

export type StudyStatus = 'new' | 'reading' | 'done'

export const STUDY_STATUSES: Record<StudyStatus, { label: string; color: ColorName; icon: LucideIcon }> = {
  new: { label: 'Novo', color: 'blue', icon: Book },
  reading: { label: 'Lendo', color: 'orange', icon: BookOpen },
  done: { label: 'Concluído', color: 'green', icon: Check },
}
