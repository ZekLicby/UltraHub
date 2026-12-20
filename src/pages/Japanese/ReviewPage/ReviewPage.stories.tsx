import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { JAPANESE_PROGRESS_STORAGE_KEY } from '../../../modules/japanese/learning/progress'
import { japanesePaths } from '../../../navigation/pages'
import { ReviewPage } from './ReviewPage'

const meta = {
  title: 'Japanese/Review',
  component: ReviewPage,
  parameters: { initialEntries: [japanesePaths.review] },
  beforeEach: () => {
    localStorage.removeItem(JAPANESE_PROGRESS_STORAGE_KEY)
  },
} satisfies Meta<typeof ReviewPage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Revisão espaçada' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Voltar ao japonês' })).toBeVisible()
  },
}
