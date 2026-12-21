import { ArrowLeft } from 'lucide-react'
import { Link, type LinkProps } from 'react-router'
import styles from './BackLink.module.css'

export interface BackLinkProps extends LinkProps {
  sticky?: boolean
}

export function BackLink({ sticky, className, children, ...rest }: BackLinkProps) {
  const link = (
    <Link className={[styles.link, className].filter(Boolean).join(' ')} {...rest}>
      <ArrowLeft width={16} height={16} aria-hidden="true" />
      {children}
    </Link>
  )

  return sticky ? <div className={styles.sticky}>{link}</div> : link
}
