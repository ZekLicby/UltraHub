import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { IconButton } from '../IconButton/IconButton'
import styles from './ScrollToTopButton.module.css'

export interface ScrollToTopButtonProps {
  threshold?: number
  label?: string
}

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

function findScrollParent(element: HTMLElement): HTMLElement {
  let parent = element.parentElement
  while (parent) {
    const { overflowY } = getComputedStyle(parent)
    if (overflowY === 'auto' || overflowY === 'scroll') return parent
    parent = parent.parentElement
  }
  return (document.scrollingElement as HTMLElement | null) ?? document.documentElement
}

const prefersReducedMotion = () =>
  document.documentElement.dataset.reducedMotion === 'true' || window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function ScrollToTopButton({ threshold = 300, label = 'Voltar ao topo' }: ScrollToTopButtonProps) {
  const anchor = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!anchor.current) return
    const target = findScrollParent(anchor.current)
    scroller.current = target
    const source: HTMLElement | Window = target === document.scrollingElement ? window : target
    const update = () => setVisible(target.scrollTop > threshold)
    update()
    source.addEventListener('scroll', update, { passive: true })
    return () => source.removeEventListener('scroll', update)
  }, [threshold])

  const goToTop = () => {
    const target = scroller.current
    if (!target) return
    target.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    const first = target.querySelector<HTMLElement>(FOCUSABLE)
    first?.focus({ preventScroll: true })
  }

  return (
    <div ref={anchor} className={styles.anchor}>
      {visible && (
        <IconButton label={label} className={styles.button} onClick={goToTop}>
          <ArrowUp size={20} aria-hidden="true" />
        </IconButton>
      )}
    </div>
  )
}
