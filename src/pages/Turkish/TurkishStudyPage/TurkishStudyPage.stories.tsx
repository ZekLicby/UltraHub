import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { AppRoutes } from '../../../AppRoutes'
import { BOOKS_STORAGE_KEY } from '../../../modules/turkish/progress/bookStatus'
import { turkishPaths } from '../../../navigation/pages'

const meta = {
  title: 'Pages/Turkish study',
  component: AppRoutes,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  beforeEach: () => {
    localStorage.removeItem(BOOKS_STORAGE_KEY)
  },
} satisfies Meta<typeof AppRoutes>

export default meta
type Story = StoryObj<typeof meta>

export const HomeLinksToStudy: Story = {
  parameters: { initialEntries: [turkishPaths.home] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: /Estude o alfabeto/ }))
    await expect(await canvas.findByRole('region', { name: 'Nível 1' })).toBeVisible()
  },
}

export const BookStatusFollowsReading: Story = {
  parameters: { initialEntries: [turkishPaths.study] },
  play: async ({ canvas, userEvent }) => {
    const shelf = () => within(canvas.getByRole('region', { name: 'Nível 1' }))
    await expect(shelf().getAllByRole('link', { name: /Novo/ })).toHaveLength(3)

    await userEvent.click(shelf().getByRole('link', { name: /Alfabeto/ }))
    await userEvent.click(await canvas.findByRole('link', { name: 'Voltar' }))
    await expect(await canvas.findByRole('link', { name: /Alfabeto.*Lendo/ })).toBeVisible()

    await userEvent.click(canvas.getByRole('link', { name: /Alfabeto/ }))
    await userEvent.click(await canvas.findByRole('button', { name: 'Concluído' }))
    await expect(canvas.getByRole('button', { name: 'Marcar como não concluído' })).toBeVisible()
    await userEvent.click(canvas.getByRole('link', { name: 'Voltar' }))
    await expect(await canvas.findByRole('link', { name: /Alfabeto.*Concluído/ })).toBeVisible()
  },
}

export const BackKeepsTheStatusFilter: Story = {
  parameters: { initialEntries: [`${turkishPaths.study}?status=new`] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: /Apresentações/ }))
    await userEvent.click(await canvas.findByRole('link', { name: 'Voltar' }))
    await expect(await canvas.findByRole('button', { name: 'Novos' })).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.queryByRole('link', { name: /Apresentações/ })).toBeNull()
  },
}
