import { useState } from 'react'
import { useLocation } from 'react-router'
import { BackLink, Box, CardGrid, ChapterCard } from '../../../components'
import type { TurkishBook } from '../../../modules/turkish/data/levels'
import { getChapterStatus, readChapterStatuses } from '../../../modules/turkish/progress/bookStatus'
import { turkishPaths } from '../../../navigation/pages'
import styles from './TurkishBookPage.module.css'

export function TurkishBookPage({ book }: { book: TurkishBook }) {
  const { search } = useLocation()
  const [statuses] = useState(readChapterStatuses)

  return (
    <Box as="div" className={styles.screen}>
      <BackLink sticky to={`${turkishPaths.study}${search}`}>Voltar</BackLink>
      <CardGrid size="sm" className={styles.chapters}>
        {book.chapters.map((chapter, index) => (
          <ChapterCard
            key={chapter.id}
            number={index + 1}
            title={chapter.title}
            to={`${turkishPaths.chapter(book.id, chapter.id)}${search}`}
            status={getChapterStatus(statuses, book.id, chapter.id)}
          />
        ))}
      </CardGrid>
    </Box>
  )
}
