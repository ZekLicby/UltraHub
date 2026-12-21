import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { BackLink, Box, ChapterContent, Button, ScrollToTopButton, TurkishAudioButton, Typography } from '../../../components'
import type { TurkishChapter } from '../../../modules/turkish/data/levels'
import {
  getChapterStatus,
  readChapterStatuses,
  saveChapterStatus,
} from '../../../modules/turkish/progress/bookStatus'
import { turkishPaths } from '../../../navigation/pages'
import styles from './TurkishChapterPage.module.css'

const PLACEHOLDER = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
]

export function TurkishChapterPage({ bookId, chapter }: { bookId: string; chapter: TurkishChapter }) {
  const chapterId = chapter.id
  const { search } = useLocation()
  const [done, setDone] = useState(() => getChapterStatus(readChapterStatuses(), bookId, chapterId) === 'done')

  useEffect(() => {
    if (getChapterStatus(readChapterStatuses(), bookId, chapterId) === 'new') {
      saveChapterStatus(bookId, chapterId, 'reading')
    }
  }, [bookId, chapterId])

  const toggle = () => {
    saveChapterStatus(bookId, chapterId, done ? 'reading' : 'done')
    setDone(!done)
  }

  const finishButton = (
    <Button variant={done ? 'outline' : 'solid'} color={done ? 'gray' : 'green'} onClick={toggle} className={styles.finish}>
      {done ? 'Marcar como não concluído' : 'Finalizar capítulo'}
    </Button>
  )

  return (
    <Box as="div" className={styles.screen}>
      <BackLink sticky to={`${turkishPaths.book(bookId)}${search}`}>Voltar</BackLink>
      {chapter.content ? (
        <ChapterContent {...chapter.content} renderAudio={(text) => <TurkishAudioButton text={text} />} footer={finishButton} />
      ) : (
        <Box as="article" className={styles.content}>
          {PLACEHOLDER.map((paragraph) => (
            <Typography key={paragraph} lang="la">
              {paragraph}
            </Typography>
          ))}
        </Box>
      )}
      {!chapter.content && finishButton}
      <ScrollToTopButton />
    </Box>
  )
}
