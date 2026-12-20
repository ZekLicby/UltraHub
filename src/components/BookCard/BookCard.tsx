import { Book, BookOpen, Check, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import type { ColorName } from '../../tokens'
import { colorVars } from '../colorVars'
import { Tag } from '../Tag/Tag'
import { Typography } from '../Typography/Typography'
import styles from './BookCard.module.css'

export type BookStatus = 'new' | 'reading' | 'done'

const STATUSES: Record<BookStatus, { label: string; color: ColorName; icon: LucideIcon }> = {
  new: { label: 'Novo', color: 'blue', icon: Book },
  reading: { label: 'Lendo', color: 'orange', icon: BookOpen },
  done: { label: 'Concluído', color: 'green', icon: Check },
}

export interface BookCardProps {
  title: string
  to?: string
  status?: BookStatus
  number?: number
}

export function BookCard({ title, to, status = 'new', number }: BookCardProps) {
  const { label, color, icon: Icon } = STATUSES[to ? status : 'new']
  const content = (
    <>
      <span className={styles.page} aria-hidden="true">
        {to && '→'}
      </span>
      <span className={styles.cover}>
        <Typography as="span" size="sm" weight="bold" color="on-solid" align="center">
          {title}
        </Typography>
        <span className={styles.header}>
          {number !== undefined && (
            <Typography as="span" size="xs" weight="bold" color="on-solid">
              #{number}
            </Typography>
          )}
          <span className={styles.tag}>
            <Tag size="sm" color="gray">
              {to ? (
                <span className={styles.status}>
                  <Icon aria-hidden="true" />
                  {label}
                </span>
              ) : (
                'Em breve'
              )}
            </Tag>
          </span>
        </span>
      </span>
    </>
  )

  if (!to) {
    return (
      <div className={styles.book} style={colorVars(color)} data-soon="">
        {content}
      </div>
    )
  }

  return (
    <Link to={to} className={styles.book} style={colorVars(color)}>
      {content}
    </Link>
  )
}
