import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { BackLink, Box, ChapterContent, Button, ScrollToTopButton, TurkishAudioButton } from '../../../components'
import type { TurkishChapter } from '../../../modules/turkish/data/levels'
import {
  getChapterStatus,
  readChapterStatuses,
  saveChapterStatus,
} from '../../../modules/turkish/progress/bookStatus'
import { turkishPaths } from '../../../navigation/pages'
import styles from './TurkishChapterPage.module.css'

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
      <ChapterContent {...chapter.content} renderAudio={(text) => <TurkishAudioButton text={text} />} footer={finishButton} />
      <ScrollToTopButton />
    </Box>
  )
}
