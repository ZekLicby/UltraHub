import { STUDY_STATUSES, type StudyStatus } from '../studyStatus'
import { Tag } from '../Tag/Tag'
import styles from './StatusTag.module.css'

export function StatusTag({ status }: { status: StudyStatus }) {
  const { label, color, icon: Icon } = STUDY_STATUSES[status]

  return (
    <Tag size="sm" color={color} className={styles.tag}>
      <Icon aria-hidden="true" className={styles.icon} />
      {label}
    </Tag>
  )
}
