import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'
import { BackLink, Box, Button } from '../../../components'
import { readBookStatuses, saveBookStatus } from '../../../modules/turkish/progress/bookStatus'
import { turkishPaths } from '../../../navigation/pages'
import styles from './TurkishBookPage.module.css'

export function TurkishBookPage({ bookId }: { bookId: string }) {
  const { search } = useLocation()
  const [done, setDone] = useState(() => readBookStatuses()[bookId] === 'done')

  useEffect(() => {
    if (!readBookStatuses()[bookId]) saveBookStatus(bookId, 'reading')
  }, [bookId])

  const toggle = () => {
    saveBookStatus(bookId, done ? 'reading' : 'done')
    setDone(!done)
  }

  return (
    <Box as="div" className={styles.screen}>
      <BackLink to={`${turkishPaths.study}${search}`}>Voltar</BackLink>
      <Button variant={done ? 'outline' : 'solid'} color={done ? 'gray' : 'green'} onClick={toggle}>
        {done ? 'Marcar como não concluído' : 'Concluído'}
      </Button>
    </Box>
  )
}
