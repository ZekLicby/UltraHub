import { useState, type ReactNode } from 'react'
import { MoreHorizontal } from 'lucide-react'
import { IconButton } from '../IconButton/IconButton'
import { Popover, PopoverContent, PopoverTrigger } from '../Popover/Popover'
import styles from './ActionsMenu.module.css'

export interface ActionsMenuItem {
  label: string
  icon?: ReactNode
  tone?: 'default' | 'danger'
  onSelect: () => void
}

export interface ActionsMenuProps {
  label: string
  items: ActionsMenuItem[]
}

export function ActionsMenu({ label, items }: ActionsMenuProps) {
  const [open, setOpen] = useState(false)

  if (items.length === 0) return null

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <IconButton label={label} size="sm">
          <MoreHorizontal size={18} aria-hidden="true" />
        </IconButton>
      </PopoverTrigger>
      <PopoverContent className={styles.menu} align="end">
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.label}>
              <button
                type="button"
                className={styles.item}
                data-tone={item.tone}
                onClick={() => {
                  setOpen(false)
                  item.onSelect()
                }}
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
