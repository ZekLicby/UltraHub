import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { StatusTag } from './StatusTag'

const meta = {
  title: 'Components/StatusTag',
  component: StatusTag,
  tags: ['ai-generated'],
  args: { status: 'new' },
} satisfies Meta<typeof StatusTag>

export default meta
type Story = StoryObj<typeof meta>

export const New: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Novo')).toBeVisible()
  },
}

export const Reading: Story = { args: { status: 'reading' } }

export const Done: Story = { args: { status: 'done' } }
