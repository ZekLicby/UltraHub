import { useState } from 'react'
import { BackLink, Bookcase, Box } from '../../../components'
import { TURKISH_LEVELS } from '../../../modules/turkish/data/levels'
import {
  getBookStatus,
  hasBooksProgress,
  readChapterStatuses,
  resetBooksProgress,
} from '../../../modules/turkish/progress/bookStatus'
import { turkishPaths } from '../../../navigation/pages'
import { ResetProgressMenu } from '../ResetProgressMenu/ResetProgressMenu'
import styles from './TurkishStudyPage.module.css'

export function TurkishStudyPage() {
  const [statuses, setStatuses] = useState(readChapterStatuses)
  const shelves = TURKISH_LEVELS.map((level) => {
    const availableBooks = level.books.filter((book) => !book.comingSoon)
    const bookIds = availableBooks.map((book) => book.id)
    const allBookIds = level.books.map((book) => book.id)
    const scope = availableBooks.length === 1 ? 'do livro desta estante' : `dos ${availableBooks.length} livros desta estante`

    return {
      ...level,
      actions: (
        <ResetProgressMenu
          menuLabel={`Ações da estante ${level.title}`}
          itemLabel="Reiniciar progresso da estante"
          title={`Reiniciar a estante ${level.title}?`}
          description={`O progresso ${scope} será apagado e não dá para desfazer.`}
          hasProgress={hasBooksProgress(bookIds, statuses)}
          onConfirm={() => {
            resetBooksProgress(allBookIds)
            setStatuses(readChapterStatuses())
          }}
        />
      ),
      books: level.books.map((book) => ({
        id: book.id,
        title: book.title,
        to: book.comingSoon ? undefined : turkishPaths.book(book.id),
        status: getBookStatus(book, statuses),
      })),
    }
  })

  return (
    <Box as="div" className={styles.screen}>
      <BackLink sticky to={turkishPaths.home}>
        Voltar
      </BackLink>
      <Bookcase shelves={shelves} />
    </Box>
  )
}
