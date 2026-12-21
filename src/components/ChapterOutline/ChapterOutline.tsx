import { useEffect, useRef, useState, type MouseEvent } from 'react'
import * as Collapsible from '@radix-ui/react-collapsible'
import { ChevronDown } from 'lucide-react'
import { findScrollParent, prefersReducedMotion } from '../scrollParent'
import { pickActiveSection } from './activeSection'
import styles from './ChapterOutline.module.css'

export interface ChapterOutlineItem {
  id: string
  title: string
}

export interface ChapterOutlineProps {
  items: ChapterOutlineItem[]
  title?: string
}

const OFFSET = 96

export function ChapterOutline({ items, title = 'Neste capítulo' }: ChapterOutlineProps) {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string | undefined>(items[0]?.id)
  const locked = useRef(false)

  useEffect(() => {
    if (!root.current) return
    const scroller = findScrollParent(root.current)
    const isPage = scroller === document.scrollingElement
    const source: HTMLElement | Window = isPage ? window : scroller
    const update = () => {
      if (locked.current) return
      const top = isPage ? 0 : scroller.getBoundingClientRect().top
      const sections = items.flatMap((item) => {
        const heading = document.getElementById(item.id)
        return heading ? [{ id: item.id, top: heading.getBoundingClientRect().top - top }] : []
      })
      setActiveId(
        pickActiveSection(
          sections,
          { scrollTop: scroller.scrollTop, clientHeight: scroller.clientHeight, scrollHeight: scroller.scrollHeight },
          OFFSET,
        ),
      )
    }
    const unlock = () => {
      locked.current = false
    }
    const unlockOnKey = (event: Event) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes((event as KeyboardEvent).key)) unlock()
    }
    update()
    source.addEventListener('scroll', update, { passive: true })
    source.addEventListener('wheel', unlock, { passive: true })
    source.addEventListener('touchstart', unlock, { passive: true })
    source.addEventListener('pointerdown', unlock, { passive: true })
    window.addEventListener('keydown', unlockOnKey)
    return () => {
      source.removeEventListener('scroll', update)
      source.removeEventListener('wheel', unlock)
      source.removeEventListener('touchstart', unlock)
      source.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlockOnKey)
    }
  }, [items])

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    const heading = document.getElementById(id)
    if (!heading) return
    heading.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    heading.focus({ preventScroll: true })
    locked.current = true
    setActiveId(id)
    setOpen(false)
  }

  return (
    <nav ref={root} className={styles.outline} aria-label={title}>
      <Collapsible.Root open={open} onOpenChange={setOpen}>
        <Collapsible.Trigger className={styles.trigger}>
          {title}
          <ChevronDown className={styles.chevron} size={16} aria-hidden="true" />
        </Collapsible.Trigger>
        <p className={styles.heading} aria-hidden="true">
          {title}
        </p>
        <Collapsible.Content forceMount className={styles.panel}>
          <ol className={styles.list}>
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={styles.link}
                  aria-current={item.id === activeId ? 'location' : undefined}
                  onClick={(event) => go(event, item.id)}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ol>
        </Collapsible.Content>
      </Collapsible.Root>
    </nav>
  )
}
