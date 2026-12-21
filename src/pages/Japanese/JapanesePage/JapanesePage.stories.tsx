import type { Meta, StoryObj } from '@storybook/react-vite'
import { Outlet, Route, Routes } from 'react-router'
import { JapanesePage } from './JapanesePage'

const meta = {
  title: 'Japanese/Dashboard',
  component: JapanesePage,
  decorators: [
    (Story) => (
      <Routes>
        <Route element={<Outlet context={{ user: { name: 'Estudante' } }} />}>
          <Route path="/languages/japanese" element={<Story />} />
        </Route>
      </Routes>
    ),
  ],
  parameters: { initialEntries: ['/languages/japanese'] },
} satisfies Meta<typeof JapanesePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
