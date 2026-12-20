import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Bookcase, type BookcaseShelf } from './Bookcase'

const shelf = (
  level: number,
  description: string,
  titles: string[],
  statuses: BookcaseShelf['books'][number]['status'][] = [],
): BookcaseShelf => ({
  id: `level-${level}`,
  title: `Nível ${level}`,
  description,
  books: titles.map((title, index) => ({ id: title, title, to: '/destino', status: statuses[index] })),
})

const shelves = [
  shelf(1, 'Primeiras palavras', ['Alfabeto', 'Saudações e despedidas', 'Apresentações'], ['done', 'reading']),
  shelf(2, 'Situações do dia a dia', ['Cores', 'Números', 'Horas e datas', 'Família']),
  shelf(3, 'Em viagem', ['Táxi', 'Restaurante', 'Hotel', 'Emergências']),
]

const meta = {
  title: 'Components/Bookcase',
  component: Bookcase,
  tags: ['ai-generated'],
  args: { shelves },
} satisfies Meta<typeof Bookcase>

export default meta
type Story = StoryObj<typeof meta>

export const FilterByShelf: Story = {
  play: async ({ canvas, userEvent }) => {
    const filter = within(canvas.getByRole('group', { name: 'Filtrar por prateleira' }))
    await expect(filter.getByRole('button', { name: /Todas/ })).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getAllByRole('region')).toHaveLength(3)

    await userEvent.click(filter.getByRole('button', { name: /Nível 2/ }))
    await expect(filter.getByRole('button', { name: /Nível 2/ })).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getAllByRole('region')).toHaveLength(1)
    await expect(canvas.getAllByRole('link')).toHaveLength(4)

    await userEvent.click(filter.getByRole('button', { name: /Todas/ }))
    await expect(canvas.getAllByRole('link')).toHaveLength(11)
  },
}

export const FilterByStatus: Story = {
  play: async ({ canvas, userEvent }) => {
    const filter = within(canvas.getByRole('group', { name: 'Filtrar por status' }))
    await userEvent.click(filter.getByRole('button', { name: 'Concluídos' }))
    await expect(canvas.getAllByRole('link')).toHaveLength(1)
    await expect(canvas.getByRole('link', { name: /Alfabeto/ })).toHaveAttribute('href', '/destino?status=done')
    await userEvent.click(filter.getByRole('button', { name: 'Lendo' }))
    await expect(canvas.getByRole('link', { name: /Saudações/ })).toHaveTextContent('#2')
    await userEvent.click(filter.getByRole('button', { name: 'Novos' }))
    await expect(canvas.getAllByRole('link')).toHaveLength(9)

    const shelfFilter = within(canvas.getByRole('group', { name: 'Filtrar por prateleira' }))
    await expect(shelfFilter.getByRole('button', { name: 'Nível 1' })).toHaveTextContent(/^Nível 1$/)
    await userEvent.click(shelfFilter.getByRole('button', { name: /Nível 2/ }))
    await userEvent.click(filter.getByRole('button', { name: 'Lendo' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('Nenhum livro com esse status.')
  },
}

export const RestoresShelfFromAddress: Story = {
  parameters: { initialEntries: ['/?shelf=level-3'] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Nível 3' })).toBeVisible()
    await expect(canvas.getAllByRole('region')).toHaveLength(1)
  },
}

export const UnknownShelfShowsAll: Story = {
  parameters: { initialEntries: ['/?shelf=missing'] },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('region')).toHaveLength(3)
  },
}

export const ManyShelves: Story = {
  args: {
    shelves: Array.from({ length: 10 }, (_, index) =>
      shelf(index + 1, 'Exemplo', [`Livro ${index + 1}`]),
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('region', { name: 'Nível 10' })).toBeInTheDocument()
  },
}

export const SingleShelfHasNoFilter: Story = {
  args: { shelves: shelves.slice(0, 1) },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('group', { name: 'Filtrar por prateleira' })).toBeNull()
  },
}
