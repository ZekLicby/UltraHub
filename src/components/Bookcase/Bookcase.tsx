import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { BookCard, type BookStatus } from '../BookCard/BookCard'
import { Bookshelf } from '../Bookshelf/Bookshelf'
import { Box } from '../Box/Box'
import { ToggleChip } from '../ToggleChip/ToggleChip'
import { Typography } from '../Typography/Typography'
import styles from './Bookcase.module.css'

export interface BookcaseShelf {
  id: string
  title: string
  description?: string
  actions?: ReactNode
  books: { id: string; title: string; to?: string; status?: BookStatus }[]
}

export interface BookcaseProps {
  shelves: BookcaseShelf[]
}

const STATUS_FILTERS: { id: BookStatus; label: string }[] = [
  { id: 'new', label: 'Novos' },
  { id: 'reading', label: 'Lendo' },
  { id: 'done', label: 'Concluídos' },
]

const statusOf = (book: BookcaseShelf['books'][number]) => (book.to ? (book.status ?? 'new') : undefined)

export function Bookcase({ shelves }: BookcaseProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedShelf = shelves.find((shelf) => shelf.id === searchParams.get('shelf'))
  const selectedStatus = STATUS_FILTERS.find((status) => status.id === searchParams.get('status'))?.id
  const search = searchParams.size > 0 ? `?${searchParams}` : ''
  const visible = (selectedShelf ? [selectedShelf] : shelves)
    .map((shelf) => ({
      ...shelf,
      books: shelf.books
        .map((book, index) => ({ ...book, number: index + 1 }))
        .filter((book) => !selectedStatus || statusOf(book) === selectedStatus),
    }))
    .filter((shelf) => shelf.books.length > 0)

  const select = (param: 'shelf' | 'status', value?: string) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(param, value)
    else next.delete(param)
    setSearchParams(next, { replace: true })
  }

  return (
    <Box as="div" className={styles.bookcase}>
      <Box as="div" className={styles.filters}>
        {shelves.length > 1 && (
          <Box as="div" className={styles.filter} role="group" aria-label="Filtrar por prateleira">
            <ToggleChip
              className={styles.chip}
              indicator={false}
              selected={!selectedShelf}
              label="Todas"
              onClick={() => select('shelf')}
            />
            {shelves.map((shelf) => (
              <ToggleChip
                key={shelf.id}
                className={styles.chip}
                indicator={false}
                selected={shelf.id === selectedShelf?.id}
                label={shelf.title}
                onClick={() => select('shelf', shelf.id)}
              />
            ))}
          </Box>
        )}
        <Box as="div" className={`${styles.filter} ${styles.statusFilter}`} role="group" aria-label="Filtrar por status">
          <ToggleChip
            className={styles.chip}
            indicator={false}
            selected={!selectedStatus}
            label="Todos"
            onClick={() => select('status')}
          />
          {STATUS_FILTERS.map((status) => (
            <ToggleChip
              key={status.id}
              className={styles.chip}
              indicator={false}
              selected={status.id === selectedStatus}
              label={status.label}
              onClick={() => select('status', status.id)}
            />
          ))}
        </Box>
      </Box>
      {visible.length === 0 && <Typography role="status">Nenhum livro com esse status.</Typography>}
      {visible.map((shelf) => (
        <Bookshelf key={shelf.id} title={shelf.title} description={shelf.description} actions={shelf.actions}>
          {shelf.books.map((book) => (
            <BookCard key={book.id} number={book.number} title={book.title} to={book.to && `${book.to}${search}`} status={book.status} />
          ))}
        </Bookshelf>
      ))}
    </Box>
  )
}
