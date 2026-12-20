import { Link } from 'react-router'
import { StatusTag } from '../StatusTag/StatusTag'
import type { StudyStatus } from '../studyStatus'
import { Typography } from '../Typography/Typography'
import styles from './ChapterCard.module.css'

export interface ChapterCardProps {
  number: number
  title: string
  to: string
  status?: StudyStatus
}

export function ChapterCard({ number, title, to, status = 'new' }: ChapterCardProps) {
  return (
    <Link to={to} className={styles.page}>
      <span className={styles.header}>
        <Typography as="span" size="xs" weight="bold" color="text-muted">
          #{number}
        </Typography>
        <span className={styles.tag}>
          <StatusTag status={status} />
        </span>
      </span>
      <Typography as="span" size="sm" weight="bold" align="center" className={styles.title}>
        {title}
      </Typography>
    </Link>
  )
}
