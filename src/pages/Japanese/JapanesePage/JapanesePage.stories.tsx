import type { Meta, StoryObj } from '@storybook/react-vite'
import { Outlet, Route, Routes } from 'react-router'
import { expect } from 'storybook/test'
import { JAPANESE_PROGRESS_STORAGE_KEY } from '../../../modules/japanese/learning/progress'
import { JapanesePage } from './JapanesePage'

const meta = {
  title: 'Japanese/Dashboard',
  component: JapanesePage,
  decorators: [
    (Story) => (
      <Routes>
        <Route element={<Outlet context={{ user: { name: 'Estudante' } }} />}>
          <Route path="*" element={<Story />} />
        </Route>
      </Routes>
    ),
  ],
  beforeEach: () => {
    localStorage.removeItem(JAPANESE_PROGRESS_STORAGE_KEY)
  },
} satisfies Meta<typeof JapanesePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Visão geral' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Abrir a trilha JLPT N5' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: /Caderno de escrita/ })).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /N4/ })).toBeNull()
    await expect(canvas.getByText('Sua atividade aparecerá aqui depois da primeira sessão.')).toBeVisible()
  },
}
