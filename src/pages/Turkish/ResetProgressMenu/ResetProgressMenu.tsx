import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { ActionsMenu, ConfirmDialog } from '../../../components'

export interface ResetProgressMenuProps {
  menuLabel: string
  itemLabel: string
  title: string
  description: string
  hasProgress: boolean
  onConfirm: () => void
}

export function ResetProgressMenu({ menuLabel, itemLabel, title, description, hasProgress, onConfirm }: ResetProgressMenuProps) {
  const [confirming, setConfirming] = useState(false)

  if (!hasProgress && !confirming) return null

  return (
    <>
      <ActionsMenu
        label={menuLabel}
        items={[{ label: itemLabel, icon: <RotateCcw size={16} aria-hidden="true" />, tone: 'danger', onSelect: () => setConfirming(true) }]}
      />
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={title}
        description={description}
        confirmLabel="Reiniciar"
        cancelLabel="Cancelar"
        confirmColor="red"
        onConfirm={onConfirm}
      />
    </>
  )
}
