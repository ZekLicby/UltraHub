import { Children, useId, type ReactNode } from 'react'
import { Box } from '../Box/Box'
import { Typography } from '../Typography/Typography'
import styles from './Bookshelf.module.css'

export interface BookshelfProps {
  title: string
  description?: string
  children: ReactNode
}

export function Bookshelf({ title, description, children }: BookshelfProps) {
  const titleId = useId()

  return (
    <Box aria-labelledby={titleId} className={styles.shelf}>
      <Box as="div">
        <Typography id={titleId} variant="subtitle">
          {title}
        </Typography>
        {description && <Typography variant="caption">{description}</Typography>}
      </Box>
      <ul className={styles.books}>
        {Children.map(children, (child) => (
          <li className={styles.slot}>{child}</li>
        ))}
      </ul>
    </Box>
  )
}
