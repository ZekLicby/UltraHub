import type { Meta, StoryObj } from '@storybook/react-vite'
import { RotateCcw } from 'lucide-react'
import { expect, fn, screen } from 'storybook/test'
import { ActionsMenu } from './ActionsMenu'

const meta = {
  title: 'Components/ActionsMenu',
  component: ActionsMenu,
  tags: ['ai-generated'],
  args: {
    label: 'Ações do livro',
    items: [{ label: 'Reiniciar progresso', icon: <RotateCcw size={16} aria-hidden="true" />, tone: 'danger', onSelect: fn() }],
  },
} satisfies Meta<typeof ActionsMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Ações do livro' })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(screen.queryByRole('button', { name: 'Reiniciar progresso' })).toBeNull()
  },
}

export const OpensAndRunsTheChosenAction: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Ações do livro' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Reiniciar progresso' }))
    await expect(args.items[0].onSelect).toHaveBeenCalledTimes(1)
    await expect(screen.queryByRole('button', { name: 'Reiniciar progresso' })).toBeNull()
  },
}

export const ClosesWithEscape: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Ações do livro' })
    await userEvent.click(trigger)
    await expect(await screen.findByRole('button', { name: 'Reiniciar progresso' })).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect(screen.queryByRole('button', { name: 'Reiniciar progresso' })).toBeNull()
    await expect(trigger).toHaveFocus()
  },
}

export const WithoutItemsRendersNothing: Story = {
  args: { items: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button')).toBeNull()
  },
}
