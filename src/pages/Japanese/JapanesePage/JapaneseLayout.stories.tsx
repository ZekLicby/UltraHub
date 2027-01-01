import type { Meta, StoryObj } from '@storybook/react-vite'
import { Outlet, Route, Routes } from 'react-router'
import { expect, within } from 'storybook/test'
import { Box } from '../../../components'
import { JAPANESE_N5_CURRICULUM } from '../../../modules/japanese/data/curriculum'
import { JAPANESE_N5_UNIT_CHECKPOINTS } from '../../../modules/japanese/data/unitCheckpoints'
import {
  completeJapaneseCourseCheckpoint,
  JAPANESE_COURSE_PROGRESS_STORAGE_KEY,
  readJapaneseCourseProgress,
  writeJapaneseCourseProgress,
} from '../../../modules/japanese/learning/courseProgress'
import { applyJapanesePreferences, readJapanesePreferences } from '../../../modules/japanese/learning/preferences'
import { JAPANESE_PROGRESS_STORAGE_KEY } from '../../../modules/japanese/learning/progress'
import { japanesePaths } from '../../../navigation/pages'
import { UnitCheckpointPage } from '../CheckpointPage/UnitCheckpointPage'
import { CoursePage } from '../CoursePage/CoursePage'
import { JapanesePracticePage } from '../JapanesePracticePage/JapanesePracticePage'
import { ReviewPage } from '../ReviewPage/ReviewPage'
import { JapanesePage } from './JapanesePage'
import styles from './JapaneseLayout.stories.module.css'

const dashboard = '/languages/japanese'
const firstUnit = JAPANESE_N5_CURRICULUM.units[0]

function JapaneseLayout({ desktop = false }: { desktop?: boolean }) {
  return (
    <Box as="main" className={desktop ? styles.desktop : styles.frame}>
      <Routes>
        <Route element={<Outlet context={{ user: { name: 'Estudante' } }} />}>
          <Route path={dashboard} element={<JapanesePage />} />
          <Route path={japanesePaths.courseRoute} element={<CoursePage />} />
          <Route path={japanesePaths.checkpointRoute} element={<UnitCheckpointPage />} />
          <Route path={japanesePaths.practice} element={<JapanesePracticePage />} />
          <Route path={japanesePaths.review} element={<ReviewPage />} />
        </Route>
      </Routes>
    </Box>
  )
}

const meta = {
  title: 'Japanese/Responsive layout',
  component: JapaneseLayout,
  tags: ['ai-generated'],
  parameters: { initialEntries: [dashboard] },
  beforeEach: () => {
    const keys = [JAPANESE_COURSE_PROGRESS_STORAGE_KEY, JAPANESE_PROGRESS_STORAGE_KEY]
    const previous = keys.map(key => localStorage.getItem(key))
    keys.forEach(key => localStorage.removeItem(key))
    return () => keys.forEach((key, index) => {
      const value = previous[index]
      if (value === null) localStorage.removeItem(key)
      else localStorage.setItem(key, value)
    })
  },
} satisfies Meta<typeof JapaneseLayout>

export default meta
type Story = StoryObj<typeof meta>

async function checkWidth(frame: HTMLElement) {
  await expect(frame.clientWidth).toBeGreaterThan(0)
  await expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth + 1)
}

export const DesktopLevels: Story = {
  args: { desktop: true },
  play: async ({ canvas }) => {
    const levels = within(canvas.getByRole('region', { name: 'Trilha JLPT' })).getAllByRole('listitem')
    await expect(levels).toHaveLength(5)
    for (const level of levels) await checkWidth(level)
  },
}

export const CompactCourse: Story = {
  play: async ({ canvas, userEvent }) => {
    const frame = canvas.getByRole('main')
    await checkWidth(frame)
    const n4 = canvas.getByRole('button', { name: 'Abrir a trilha JLPT N4' })
    await expect(n4).toHaveAccessibleDescription('Após o N5')
    await userEvent.click(n4)
    await expect(canvas.getByText('Conclua o percurso N5 para liberar o N4')).toBeVisible()
    await checkWidth(frame)
    await userEvent.click(canvas.getByRole('button', { name: 'Abrir trilha N5' }))
    await checkWidth(frame)
    await userEvent.click(canvas.getByRole('button', { name: 'Continuar kana' }))
    await expect(canvas.getByRole('link', { name: 'Voltar à trilha N5' })).toBeVisible()
    await expect(canvas.queryByRole('button', { name: 'Voltar à trilha N5' })).toBeNull()
    await checkWidth(frame)
  },
}

export const CompactReview: Story = {
  beforeEach: () => {
    const previous = readJapanesePreferences()
    applyJapanesePreferences({ ...previous, textSize: 18 })
    return () => applyJapanesePreferences(previous)
  },
  play: async ({ canvas, userEvent }) => {
    const frame = canvas.getByRole('main')
    await checkWidth(frame)
    await userEvent.click(canvas.getByRole('button', { name: 'Revisões Em dia' }))
    await expect(canvas.getByRole('textbox')).toBeVisible()
    await checkWidth(frame)
    await userEvent.click(canvas.getByRole('button', { name: 'Não lembro, revelar resposta' }))
    for (const label of ['De novo', 'Difícil', 'Bom', 'Fácil']) {
      const button = canvas.getByRole('button', { name: new RegExp('^' + label) })
      await expect(button).toBeVisible()
      await checkWidth(button)
    }
    await checkWidth(frame)
  },
}

export const CompactCheckpoint: Story = {
  parameters: { initialEntries: [`${japanesePaths.checkpoint}?unit=${firstUnit.id}`] },
  beforeEach: () => {
    const progress = readJapaneseCourseProgress()
    progress.completedLessonIds = [...firstUnit.lessonIds]
    progress.completedKanaLessonIds = [...firstUnit.kanaLessonIds]
    writeJapaneseCourseProgress(progress)
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('progressbar', { name: 'Perguntas respondidas' })).toBeVisible()
    await checkWidth(canvas.getByRole('main'))
  },
}

export const UnlockedN4: Story = {
  beforeEach: () => {
    const progress = readJapaneseCourseProgress()
    progress.completedLessonIds = JAPANESE_N5_CURRICULUM.units.flatMap(unit => unit.lessonIds)
    progress.completedKanaLessonIds = JAPANESE_N5_CURRICULUM.units.flatMap(unit => unit.kanaLessonIds)
    const completed = JAPANESE_N5_UNIT_CHECKPOINTS.reduce((current, checkpoint) =>
      completeJapaneseCourseCheckpoint(current, checkpoint.unitId, checkpoint.questions.map(question => ({
        questionId: question.id, lessonId: question.lessonId, selectedOptionId: question.answer,
        skill: question.skill, correct: true,
      }))), progress)
    writeJapaneseCourseProgress(completed)
  },
  play: async ({ canvas, userEvent }) => {
    const n4 = canvas.getByRole('button', { name: 'Abrir a trilha JLPT N4' })
    await expect(canvas.getByRole('button', { name: 'Abrir a trilha JLPT N5' })).toHaveAccessibleDescription('Concluído')
    await expect(n4).toHaveAccessibleDescription('Em andamento')
    await userEvent.click(n4)
    await expect(canvas.queryByText('Conclua o percurso N5 para liberar o N4')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Continuar estudando' })).toBeEnabled()
    await checkWidth(canvas.getByRole('main'))
  },
}
