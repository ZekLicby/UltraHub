import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fireEvent, screen, within } from 'storybook/test'
import { JAPANESE_PROGRESS_STORAGE_KEY, readJapaneseLearningData } from '../../../modules/japanese/learning/progress'
import { japanesePaths } from '../../../navigation/pages'
import Workbook from './Workbook'

const meta = {
  title: 'Japanese/WritingGame',
  component: Workbook,
  tags: ['ai-generated'],
  parameters: { initialEntries: [japanesePaths.writingGame] },
} satisfies Meta<typeof Workbook>

export default meta
type Story = StoryObj<typeof meta>

export const Guided: Story = {
  play: async ({ canvas, userEvent }) => {
    const first = within(await canvas.findByRole('article', { name: 'Palavra 1' }))
    await expect(first.getByRole('heading', { name: 'あたま' })).toBeVisible()
    await expect(first.getAllByRole('img', { name: /Quadro/ })).toHaveLength(3)
    await expect(first.getByRole('button', { name: 'Concluir' })).toBeDisabled()
    const eye = within(canvas.getByRole('article', { name: 'Palavra 3' }))
    await userEvent.click(eye.getByRole('button', { name: 'Kanji' }))
    await userEvent.click(eye.getByRole('button', { name: /Ver traços de 目/ }))
    await expect(eye.getByRole('status')).toHaveTextContent(/^[1-5]\/5$/)
    await userEvent.click(eye.getByRole('button', { name: 'Ocultar modelo' }))
    await expect(eye.queryByRole('button', { name: /traços de 目/ })).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Ajustar todos os quadros' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Usar kanji quando disponível' }))
    await expect(first.getByRole('img', { name: /Quadro 1 · 頭/ })).toBeVisible()
    await userEvent.click(first.getByRole('button', { name: 'Frase' }))
    await expect(await screen.findByText('頭にぼうしをかぶります。')).toBeVisible()
  },
}

export const PenAndUndo: Story = {
  play: async ({ canvas, userEvent }) => {
    const first = within(await canvas.findByRole('article', { name: 'Palavra 1' }))
    const pad = first.getByRole('img', { name: /Quadro 1 · あ/ })
    const { left, top } = pad.getBoundingClientRect()
    const pointer = { pointerId: 1, isPrimary: true, button: 0, clientX: left + 42, clientY: top + 42 }
    await userEvent.click(pad)
    await expect(first.getByRole('button', { name: /Desfazer/ })).toBeDisabled()
    await fireEvent.pointerDown(pad, pointer)
    await fireEvent.pointerUp(pad, { ...pointer, clientX: left + 76 })
    await expect(first.getByRole('img', { name: /1 traço escrito/ })).toBeVisible()
    await userEvent.click(first.getByRole('button', { name: 'Kanji' }))
    await expect(first.getByRole('button', { name: /Desfazer/ })).toBeDisabled()
    await userEvent.click(first.getByRole('button', { name: 'Kana' }))
    await userEvent.click(first.getByRole('button', { name: /Desfazer/ }))
    await expect(first.getByRole('button', { name: /Desfazer/ })).toBeDisabled()
  },
}

export const PictureRecall: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Temas' }))
    await userEvent.click(await screen.findByRole('button', { name: /Animais/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'De memória' }))
    const dog = within(canvas.getByRole('article', { name: 'Palavra 1' }))
    await expect(dog.getByRole('img', { name: 'cachorro' })).toBeVisible()
    await expect(dog.queryByText('いぬ')).toBeNull()
    await expect(dog.queryByRole('button', { name: 'Ouvir' })).toBeNull()
    await userEvent.click(dog.getByRole('button', { name: 'Digitar' }))
    await userEvent.type(dog.getByRole('textbox'), 'いぬ')
    await userEvent.click(dog.getByRole('button', { name: 'Revelar resposta' }))
    await expect(dog.getByRole('status')).toHaveTextContent('A escrita confere.')
    await expect(dog.getByText('犬')).toBeVisible()
    await userEvent.click(dog.getByRole('button', { name: 'Lembrei' }))
    await expect(canvas.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1')
    await userEvent.click(canvas.getByRole('button', { name: 'Reiniciar sessão' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Continuar aqui' }))
    await expect(dog.getByText('Concluída')).toBeVisible()
    const cat = within(canvas.getByRole('article', { name: 'Palavra 2' }))
    await userEvent.click(cat.getByRole('button', { name: 'Digitar' }))
    await userEvent.type(cat.getByRole('textbox'), 'いぬ')
    await userEvent.click(cat.getByRole('button', { name: 'Revelar resposta' }))
    await expect(cat.getByRole('status')).toHaveTextContent('Compare sua resposta com ねこ.')
    await expect(cat.queryByRole('button', { name: 'Lembrei' })).toBeNull()
  },
}

export const RetryMissedWords: Story = {
  beforeEach: () => {
    const previous = localStorage.getItem(JAPANESE_PROGRESS_STORAGE_KEY)
    localStorage.removeItem(JAPANESE_PROGRESS_STORAGE_KEY)
    return () => {
      if (previous === null) localStorage.removeItem(JAPANESE_PROGRESS_STORAGE_KEY)
      else localStorage.setItem(JAPANESE_PROGRESS_STORAGE_KEY, previous)
    }
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'De memória' }))
    const sheets = canvas.getAllByRole('article')
    for (const [index, element] of sheets.entries()) {
      const sheet = within(element)
      await fireEvent.click(sheet.getByRole('button', { name: index === 2 ? 'Não lembro' : 'Fiz no papel' }))
      await fireEvent.click(sheet.getByRole('button', { name: index === 2 ? 'Preciso revisar' : 'Lembrei' }))
    }
    await expect(canvas.getByText('Sessão concluída')).toBeVisible()
    await expect(readJapaneseLearningData().activities).toHaveLength(1)
    await userEvent.click(canvas.getByRole('button', { name: 'Refazer as marcadas' }))
    await expect(canvas.getAllByRole('article')).toHaveLength(1)
    await expect(canvas.getByRole('img', { name: 'olho' })).toBeVisible()
    await expect(canvas.queryByText('め')).toBeNull()
  },
}
