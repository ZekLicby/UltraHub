import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor } from 'storybook/test'
import { BackLink } from '../BackLink/BackLink'
import { ScrollToTopButton } from './ScrollToTopButton'

const meta = {
  title: 'Components/ScrollToTopButton',
  component: ScrollToTopButton,
  tags: ['ai-generated'],
  render: (args) => (
    <div data-testid="scroller" style={{ height: '30rem', overflowY: 'auto', padding: 'var(--space-5)', background: 'var(--color-bg)' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <BackLink to="/">Voltar</BackLink>
        {Array.from({ length: 40 }, (_, index) => (
          <p key={index}>Parágrafo {index + 1} de um capítulo longo.</p>
        ))}
        <ScrollToTopButton {...args} />
      </div>
    </div>
  ),
} satisfies Meta<typeof ScrollToTopButton>

export default meta
type Story = StoryObj<typeof meta>

const scrollTo = async (scroller: HTMLElement, top: number) => {
  scroller.scrollTop = top
  scroller.dispatchEvent(new Event('scroll'))
}

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: 'Voltar ao topo' })).toBeNull()
  },
}

export const AppearsAfterScrollingAndGoesBackToTheTop: Story = {
  play: async ({ canvas, userEvent }) => {
    const scroller = canvas.getByTestId('scroller')
    await scrollTo(scroller, 800)
    const button = await canvas.findByRole('button', { name: 'Voltar ao topo' })
    await expect(button).toBeVisible()
    await userEvent.click(button)
    await waitFor(() => expect(scroller.scrollTop).toBe(0))
    await waitFor(() => expect(canvas.queryByRole('button', { name: 'Voltar ao topo' })).toBeNull())
    await expect(canvas.getByRole('link', { name: 'Voltar' })).toHaveFocus()
  },
}

export const StaysInTheBottomRightCorner: Story = {
  play: async ({ canvas }) => {
    const scroller = canvas.getByTestId('scroller')
    await scrollTo(scroller, 800)
    const button = await canvas.findByRole('button', { name: 'Voltar ao topo' })
    const box = scroller.getBoundingClientRect()
    const rect = button.getBoundingClientRect()
    await expect(rect.bottom).toBeLessThanOrEqual(box.bottom)
    await expect(box.bottom - rect.bottom).toBeLessThan(80)
    await expect(box.right - rect.right).toBeLessThan(80)
  },
}

export const ThresholdIsConfigurable: Story = {
  args: { threshold: 2000 },
  play: async ({ canvas }) => {
    const scroller = canvas.getByTestId('scroller')
    await scrollTo(scroller, 800)
    await expect(canvas.queryByRole('button', { name: 'Voltar ao topo' })).toBeNull()
  },
}
