import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { CardGrid } from '../CardGrid/CardGrid'
import { ChapterCard } from './ChapterCard'

const meta = {
  title: 'Components/ChapterCard',
  component: ChapterCard,
  tags: ['ai-generated'],
  args: { number: 1, title: 'Vogais', to: '/destino' },
} satisfies Meta<typeof ChapterCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: /Vogais/ })
    await expect(link).toHaveAttribute('href', '/destino')
    await expect(canvas.getByText('#1')).toBeVisible()
    await expect(canvas.getByText('Novo')).toBeVisible()
    await userEvent.tab()
    await expect(link).toHaveFocus()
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

export const LongTitle: Story = {
  args: { number: 12, title: 'Harmonia vocálica em palavras emprestadas', status: 'done' },
}

const allStatuses = () => (
  <CardGrid size="sm">
    <ChapterCard number={1} title="Vogais" to="/1" status="done" />
    <ChapterCard number={2} title="Consoantes" to="/2" status="reading" />
    <ChapterCard number={3} title="Letras especiais" to="/3" />
  </CardGrid>
)

export const Grid: Story = {
  render: allStatuses,
  play: async ({ canvas }) => {
    const pages = canvas.getAllByRole('link')
    await expect(pages).toHaveLength(3)
    const pageColors = new Set(pages.map((page) => getComputedStyle(page).backgroundColor))
    await expect(pageColors.size).toBe(1)
    const tagColors = new Set(
      ['Concluído', 'Lendo', 'Novo'].map((label) => getComputedStyle(canvas.getByText(label)).backgroundColor),
    )
    await expect(tagColors.size).toBe(3)
  },
}

export const DarkTheme: Story = {
  render: allStatuses,
  globals: { theme: 'dark' },
}
