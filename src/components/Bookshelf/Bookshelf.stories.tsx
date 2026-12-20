import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { BookCard } from '../BookCard/BookCard'
import { Bookshelf } from './Bookshelf'

const books = (titles: string[]) =>
  titles.map((title) => <BookCard key={title} title={title} to="/destino" />)

const meta = {
  title: 'Components/Bookshelf',
  component: Bookshelf,
  tags: ['ai-generated'],
  args: {
    title: 'Nível 1',
    description: 'Primeiras palavras',
    children: books(['Alfabeto', 'Saudações', 'Apresentações']),
  },
} satisfies Meta<typeof Bookshelf>

export default meta
type Story = StoryObj<typeof meta>

export const OneShelf: Story = {
  play: async ({ canvas }) => {
    const shelf = within(canvas.getByRole('region', { name: 'Nível 1' }))
    await expect(shelf.getAllByRole('listitem')).toHaveLength(3)
    await expect(shelf.getByRole('link', { name: /Saudações/ })).toBeVisible()
  },
}

export const TurkishLevels: Story = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <Bookshelf {...args} />
      <Bookshelf title="Nível 2" description="Situações do dia a dia">
        {books(['Cores', 'Números', 'Horas e datas', 'Família'])}
      </Bookshelf>
      <Bookshelf title="Nível 3" description="Em viagem">
        {books(['Táxi', 'Restaurante', 'Hotel', 'Pedindo ajuda em uma emergência'])}
      </Bookshelf>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('region')).toHaveLength(3)
    await expect(canvas.getAllByRole('link')).toHaveLength(11)
  },
}
