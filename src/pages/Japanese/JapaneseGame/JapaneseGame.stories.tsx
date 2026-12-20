import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, fireEvent, screen, waitFor, within } from 'storybook/test'
import { AppRoutes } from '../../../AppRoutes'
import { HIRAGANA_GROUPS } from '../../../modules/japanese/data/hiragana'
import { WORDS } from '../../../modules/japanese/data/words'
import { japanesePaths } from '../../../navigation/pages'

const meta = {
  title: 'Pages/Japanese game',
  component: AppRoutes,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof AppRoutes>

export default meta
type Story = StoryObj<typeof meta>

const allLetters = HIRAGANA_GROUPS.flatMap((group) => group.chars)
const slow = { timeout: 5000 }

const currentJapanese = (root: HTMLElement): string =>
  root.querySelector('main [lang="ja"]')?.textContent ?? ''

type User = { type: (el: Element, text: string) => Promise<void> }

async function submit(canvas: ReturnType<typeof within>, userEvent: User, text: string) {
  const input = canvas.getByRole('textbox')
  await userEvent.type(input, `${text}{Enter}`)
}

async function waitForNextCard(canvas: ReturnType<typeof within>) {
  await waitFor(() => expect(canvas.getByRole('textbox')).toBeEnabled(), slow)
}

export const PracticePageOffersActivitiesAndFreeTraining: Story = {
  parameters: { initialEntries: [japanesePaths.practice] },
  play: async ({ canvas, userEvent }) => {
    const tabs = within(canvas.getByRole('tablist', { name: 'Atividades de japonês' })).getAllByRole('tab')
    await expect(tabs).toHaveLength(6)
    await expect(tabs[0]).toHaveAttribute('aria-selected', 'true')

    const free = within(canvas.getByRole('region', { name: 'Treinos livres' }))
    await expect(free.getAllByRole('link')).toHaveLength(2)

    await userEvent.click(free.getByRole('link', { name: /Hiragana/ }))
    await expect(canvas.getByRole('heading', { name: 'Praticar hiragana' })).toBeVisible()
    await userEvent.click(canvas.getByRole('link', { name: 'Módulos' }))
    await userEvent.click(within(canvas.getByRole('region', { name: 'Treinos livres' })).getByRole('link', { name: /Palavras/ }))
    await expect(canvas.getByRole('heading', { name: 'Praticar palavras' })).toBeVisible()
  },
}

export const PracticeTabsSwitchTheActivity: Story = {
  parameters: { initialEntries: [`${japanesePaths.practice}?activity=unknown`] },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('tab', { name: /Hiragana e Katakana/ })).toHaveAttribute('aria-selected', 'true')
    await userEvent.click(canvas.getByRole('tab', { name: /Ditado/ }))
    await expect(canvas.getByRole('tab', { name: /Ditado/ })).toHaveAttribute('aria-selected', 'true')
    await expect(canvas.getByRole('heading', { name: 'Escreva o que ouviu em japonês' })).toBeVisible()
  },
}

export const PracticePageHasBackLinkToJapanese: Story = {
  parameters: { initialEntries: [japanesePaths.practice] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: 'Voltar ao japonês' }))
    await expect(await canvas.findByRole('heading', { name: 'Visão geral' })).toBeVisible()
  },
}

export const LettersFullFlowWithTrainingOfMistakes: Story = {
  parameters: { initialEntries: [japanesePaths.lettersConfig] },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /さしすせそ/ }))
    await expect(canvas.getByText(/Os 5 hiraganas selecionados/)).toBeVisible()
    fireEvent.change(canvas.getByRole('slider'), { target: { value: '5' } })
    await expect(canvas.getByText('Cards: 5')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Começar' }))

    for (let i = 0; i < 5; i++) {
      await expect(canvas.getByText(`${i + 1} / 5`)).toBeVisible()
      const letter = allLetters.find((l) => l.char === currentJapanese(canvasElement))
      await submit(canvas, userEvent, i === 2 ? 'zzz' : (letter?.romaji ?? ''))
      if (i < 4) await waitForNextCard(canvas)
    }

    await canvas.findByRole('heading', { name: 'Partida finalizada!' }, slow)
    await expect(canvas.getByText('Acertos').previousSibling).toHaveTextContent('4')
    await expect(canvas.getByText('Erros').previousSibling).toHaveTextContent('1')
    await expect(canvas.getByText(/esperado:/)).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Treinar erros' }))
    await expect(await canvas.findByText('1 / 1')).toBeVisible()
    const letter = allLetters.find((l) => l.char === currentJapanese(canvasElement))
    await submit(canvas, userEvent, letter?.romaji ?? '')
    await canvas.findByRole('heading', { name: 'Partida finalizada!' }, slow)
    await expect(canvas.getByText('Erros').previousSibling).toHaveTextContent('0')
    await expect(canvas.queryByRole('button', { name: 'Treinar erros' })).toBeNull()

    await userEvent.click(canvas.getByRole('button', { name: 'Nova partida' }))
    await expect(canvas.getByRole('heading', { name: 'Praticar hiragana' })).toBeVisible()
  },
}

export const GameHidesLayoutAndResultBringsItBack: Story = {
  parameters: { initialEntries: [japanesePaths.lettersConfig] },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvas.getByRole('link', { name: 'UltraHub' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /さしすせそ/ }))
    fireEvent.change(canvas.getByRole('slider'), { target: { value: '5' } })
    await userEvent.click(canvas.getByRole('button', { name: 'Começar' }))

    await expect(canvas.queryByRole('link', { name: 'UltraHub' })).toBeNull()
    await expect(canvas.queryByRole('navigation')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Sair' })).toBeVisible()

    for (let i = 0; i < 5; i++) {
      const letter = allLetters.find((l) => l.char === currentJapanese(canvasElement))
      await submit(canvas, userEvent, letter?.romaji ?? '')
      if (i < 4) await waitForNextCard(canvas)
    }
    await canvas.findByRole('heading', { name: 'Partida finalizada!' }, slow)
    await expect(canvas.getByRole('link', { name: 'UltraHub' })).toBeVisible()
  },
}

export const StartingAGameRequestsBrowserFullscreen: Story = {
  parameters: { initialEntries: [japanesePaths.lettersConfig] },
  play: async ({ canvas, userEvent }) => {
    const request = fn(() => Promise.resolve())
    Object.defineProperty(document.documentElement, 'requestFullscreen', { value: request, configurable: true })
    await userEvent.click(canvas.getByRole('button', { name: 'Começar' }))
    await expect(request).toHaveBeenCalledTimes(1)
    Reflect.deleteProperty(document.documentElement, 'requestFullscreen')
  },
}

export const FeedbackShowsExpectedAnswerWhenWrong: Story = {
  parameters: { initialEntries: [japanesePaths.lettersConfig] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Começar' }))
    await submit(canvas, userEvent, 'zzz')
    await expect(await canvas.findByText(/Incorreto — resposta:/)).toBeVisible()
    await expect(canvas.getByRole('textbox')).toBeDisabled()
  },
}

export const RandomModeStartsAGame: Story = {
  parameters: { initialEntries: [japanesePaths.lettersHome] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Modo Aleatório/ }))
    await expect(await canvas.findByRole('textbox')).toBeVisible()
    await expect(canvas.getByText(/^1 \/ \d+$/)).toBeVisible()
  },
}

export const ExitAsksForConfirmation: Story = {
  parameters: { initialEntries: [japanesePaths.lettersConfig] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Começar' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Sair' }))
    const dialog = within(await screen.findByRole('alertdialog'))
    await userEvent.click(dialog.getByRole('button', { name: 'Continuar partida' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await expect(canvas.getByRole('textbox')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Sair' }))
    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Sair da partida' }))
    await expect(await canvas.findByRole('heading', { name: 'Praticar hiragana' })).toBeVisible()
  },
}

export const ConfigBlocksStartWithoutSelection: Story = {
  parameters: { initialEntries: [japanesePaths.lettersConfig] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /かきくけこ/ }))
    await userEvent.click(canvas.getByRole('button', { name: /さしすせそ/ }))
    await expect(canvas.getByRole('alert')).toHaveTextContent('Selecione ao menos um grupo de hiragana.')
    await expect(canvas.getByRole('button', { name: 'Começar' })).toBeDisabled()
  },
}

export const WordsSoundModeShowsMeaning: Story = {
  parameters: { initialEntries: [japanesePaths.wordsHome] },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await expect(canvas.getByRole('radio', { name: /Som/ })).toHaveAttribute('aria-checked', 'true')
    await userEvent.click(canvas.getByRole('link', { name: /Modo Livre/ }))
    await expect(canvas.getByText('Palavras · Som', { selector: 'span' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Começar' }))

    const word = WORDS.find((w) => w.japanese === currentJapanese(canvasElement))
    await expect(word).toBeDefined()
    await expect(canvas.getByText(word!.meaning)).toBeVisible()
    await submit(canvas, userEvent, word!.acceptedAnswers.sound[0])
    await expect(await canvas.findByText('✓ Correto')).toBeVisible()
  },
}

export const WordsMeaningModeHidesMeaning: Story = {
  parameters: { initialEntries: [japanesePaths.wordsHome] },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: /Significado/ }))
    await userEvent.click(canvas.getByRole('link', { name: /Modo Livre/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Começar' }))

    const word = WORDS.find((w) => w.japanese === currentJapanese(canvasElement))
    await expect(word).toBeDefined()
    await expect(canvas.queryByText(word!.meaning, { selector: 'main span' })).toBeNull()
    await expect(canvas.getByLabelText('O que significa?')).toBeVisible()
    await submit(canvas, userEvent, word!.acceptedAnswers.meaning[0])
    await expect(await canvas.findByText('✓ Correto')).toBeVisible()
  },
}

export const GameWithoutSessionRedirectsToPractice: Story = {
  parameters: { initialEntries: [japanesePaths.game] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('heading', { name: 'Treine japonês em uso' })).toBeVisible()
  },
}

export const ResultWithoutSessionRedirectsToPractice: Story = {
  parameters: { initialEntries: [japanesePaths.result] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('heading', { name: 'Treine japonês em uso' })).toBeVisible()
  },
}
