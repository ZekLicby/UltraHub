import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'
import styles from './BackLink.module.css'

export interface BackLinkProps extends LinkProps {
  sticky?: boolean
  end?: ReactNode
}

export function BackLink({ sticky, end, className, children, ...rest }: BackLinkProps) {
  const link = (
    <Link className={[styles.link, className].filter(Boolean).join(' ')} {...rest}>
      <ArrowLeft width={16} height={16} aria-hidden="true" />
      {children}
    </Link>
  )

  if (!sticky && !end) return link

  return (
    <div className={[styles.bar, sticky && styles.sticky].filter(Boolean).join(' ')}>
      {link}
      {end}
    </div>
  )
}
