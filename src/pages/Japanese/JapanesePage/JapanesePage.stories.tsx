import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter, Outlet, Route, Routes } from 'react-router'
import { JapanesePage } from './JapanesePage'

const meta = {
  title: 'Japanese/Dashboard',
  component: JapanesePage,
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route element={<Outlet context={{ user: { name: 'Estudante' } }} />}>
            <Route path="/" element={<Story />} />
          </Route>
        </Routes>
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof JapanesePage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
