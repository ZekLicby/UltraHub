import type { Meta, StoryObj } from '@storybook/react-vite'
import { ReviewPage } from './ReviewPage'

const meta = {
  title: 'Japanese/Review',
  component: ReviewPage,
  parameters: { initialEntries: ['/languages/japanese/practice/review'] },
} satisfies Meta<typeof ReviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
