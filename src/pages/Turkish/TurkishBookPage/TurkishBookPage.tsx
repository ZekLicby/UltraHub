import { useState } from 'react'
import { useLocation } from 'react-router'
import { BackLink, Box, CardGrid, ChapterCard } from '../../../components'
import type { TurkishBook } from '../../../modules/turkish/data/levels'
import {
  getChapterStatus,
  hasBooksProgress,
  readChapterStatuses,
  resetBookProgress,
} from '../../../modules/turkish/progress/bookStatus'
import { turkishPaths } from '../../../navigation/pages'
import { ResetProgressMenu } from '../ResetProgressMenu/ResetProgressMenu'
import styles from './TurkishBookPage.module.css'

export function TurkishBookPage({ book }: { book: TurkishBook }) {
  const { search } = useLocation()
  const [statuses, setStatuses] = useState(readChapterStatuses)
  const count = book.chapters.length

  return (
    <Box as="div" className={styles.screen}>
      <BackLink
        sticky
        to={`${turkishPaths.study}${search}`}
        end={
          <ResetProgressMenu
            menuLabel={`Ações do livro ${book.title}`}
            itemLabel="Reiniciar progresso do livro"
            title={`Reiniciar o livro ${book.title}?`}
            description={`O progresso ${count === 1 ? 'do capítulo' : `dos ${count} capítulos`} será apagado e não dá para desfazer.`}
            hasProgress={hasBooksProgress([book.id], statuses)}
            onConfirm={() => {
              resetBookProgress(book.id)
              setStatuses(readChapterStatuses())
            }}
          />
        }
      >
        Voltar
      </BackLink>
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
