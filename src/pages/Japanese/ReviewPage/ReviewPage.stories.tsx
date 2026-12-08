import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router'
import { ReviewPage } from './ReviewPage'

const meta = {
  title: 'Japanese/Review',
  component: ReviewPage,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/languages/japanese/review']}>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof ReviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
