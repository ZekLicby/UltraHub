import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { BookCard } from './BookCard'

const meta = {
  title: 'Components/BookCard',
  component: BookCard,
  tags: ['ai-generated'],
  args: { title: 'Saudações', to: '/destino' },
} satisfies Meta<typeof BookCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: /Saudações/ })
    await expect(link).toHaveAttribute('href', '/destino')
    await userEvent.tab()
    await expect(link).toHaveFocus()
  },
}

export const LongTitle: Story = {
  args: { title: 'Pedindo ajuda em uma emergência' },
}

export const ComingSoon: Story = {
  args: { to: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Em breve')).toBeVisible()
    await expect(canvas.queryByRole('link')).toBeNull()
  },
}

export const Numbered: Story = {
  args: { number: 2 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('#2')).toBeVisible()
  },
}

export const Reading: Story = {
  args: { status: 'reading' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /Lendo/ })).toBeVisible()
  },
}

export const Done: Story = {
  args: { status: 'done' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /Concluído/ })).toBeVisible()
  },
}
