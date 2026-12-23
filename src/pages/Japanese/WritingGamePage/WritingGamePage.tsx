import { lazy, Suspense } from 'react'
import { Typography } from '../../../components'

const Workbook = lazy(() => import('./Workbook'))

export function WritingGamePage() {
  return (
    <Suspense fallback={<Typography role="status">Carregando caderno…</Typography>}>
      <Workbook />
    </Suspense>
  )
}
