import { Link } from 'react-router'
import { colorVars } from '../colorVars'
import { StatusTag } from '../StatusTag/StatusTag'
import { STUDY_STATUSES, type StudyStatus } from '../studyStatus'
import { Tag } from '../Tag/Tag'
import { Typography } from '../Typography/Typography'
import styles from './BookCard.module.css'

export type BookStatus = StudyStatus

export interface BookCardProps {
  title: string
  to?: string
  status?: BookStatus
  number?: number
}

export function BookCard({ title, to, status = 'new', number }: BookCardProps) {
  const shownStatus = to ? status : 'new'
  const { color } = STUDY_STATUSES[shownStatus]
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
            {to ? (
              <StatusTag status={shownStatus} />
            ) : (
              <Tag size="sm" color="gray">
                Em breve
              </Tag>
            )}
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
