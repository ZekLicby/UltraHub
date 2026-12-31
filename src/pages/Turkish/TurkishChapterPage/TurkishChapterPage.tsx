import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { BackLink, Box, ChapterContent, Button, ScrollToTopButton, TurkishAudioButton } from '../../../components'
import { TURKISH_LEVELS, type TurkishChapter } from '../../../modules/turkish/data/levels'
import {
  getChapterStatus,
  readChapterStatuses,
  saveChapterStatus,
} from '../../../modules/turkish/progress/bookStatus'
import { turkishPaths } from '../../../navigation/pages'
import styles from './TurkishChapterPage.module.css'

const numbersBook = TURKISH_LEVELS.flatMap((level) => level.books).find((book) => book.id === 'numbers')

export function TurkishChapterPage({ bookId, chapter }: { bookId: string; chapter: TurkishChapter }) {
  const chapterId = chapter.id
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const from = params.get('from')
  params.delete('from')
  const rest = params.toString()
  const search = rest ? `?${rest}` : ''
  const cameFromNumbers = !!numbersBook?.chapters.some((item) => from === turkishPaths.chapter(numbersBook.id, item.id))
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
      <BackLink sticky to={cameFromNumbers ? `${from}${search}` : `${turkishPaths.book(bookId)}${search}`}>Voltar</BackLink>
      <ChapterContent {...chapter.content} renderAudio={(text) => <TurkishAudioButton text={text} />} footer={finishButton} />
      <ScrollToTopButton />
    </Box>
  )
}
