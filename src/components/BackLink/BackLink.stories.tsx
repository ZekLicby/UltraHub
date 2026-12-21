import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { BackLink } from './BackLink'

const meta = {
  title: 'Components/BackLink',
  component: BackLink,
  tags: ['ai-generated'],
  args: { to: '/', children: 'Voltar' },
} satisfies Meta<typeof BackLink>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Voltar' })).toHaveAttribute('href', '/')
  },
}

export const StaysVisibleWhileScrolling: Story = {
  args: { sticky: true },
  render: (args) => (
    <div data-testid="scroller" style={{ height: '30rem', overflowY: 'auto', padding: 'var(--space-5)', background: 'var(--color-bg)' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <BackLink {...args} />
        {Array.from({ length: 30 }, (_, index) => (
          <p key={index}>Parágrafo {index + 1} de um capítulo longo.</p>
        ))}
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    const scroller = canvas.getByTestId('scroller')
    const link = canvas.getByRole('link', { name: 'Voltar' })
    scroller.scrollTop = 600
    await new Promise((resolve) => setTimeout(resolve, 100))
    const top = link.getBoundingClientRect().top - scroller.getBoundingClientRect().top
    await expect(scroller.scrollTop).toBeGreaterThan(0)
    await expect(top).toBeGreaterThanOrEqual(0)
    await expect(top).toBeLessThan(40)
  },
}

export const NotStickyByDefault: Story = {
  render: (args) => (
    <div data-testid="scroller" style={{ height: '30rem', overflowY: 'auto' }}>
      <BackLink {...args} />
      {Array.from({ length: 30 }, (_, index) => (
        <p key={index}>Parágrafo {index + 1}.</p>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const scroller = canvas.getByTestId('scroller')
    const link = canvas.getByRole('link', { name: 'Voltar' })
    scroller.scrollTop = 600
    await new Promise((resolve) => setTimeout(resolve, 100))
    await expect(link.getBoundingClientRect().bottom).toBeLessThan(scroller.getBoundingClientRect().top)
  },
}
