import type { ComponentPropsWithRef } from 'react'
import styles from './CardGrid.module.css'

export interface CardGridProps extends ComponentPropsWithRef<'div'> {
  size?: 'sm' | 'md'
}

export function CardGrid({ size = 'md', className, ...rest }: CardGridProps) {
  return <div className={[styles.grid, className].filter(Boolean).join(' ')} data-size={size} {...rest} />
}
