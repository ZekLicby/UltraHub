import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, screen, waitFor, within } from 'storybook/test'
import { AppRoutes } from '../../../AppRoutes'
import { TURKISH_LEVELS } from '../../../modules/turkish/data/levels'
import { CHAPTERS_STORAGE_KEY, getBookStatus } from '../../../modules/turkish/progress/bookStatus'
import { turkishPaths } from '../../../navigation/pages'

const meta = {
  title: 'Pages/Turkish study',
  component: AppRoutes,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
  beforeEach: () => {
    localStorage.removeItem(CHAPTERS_STORAGE_KEY)
  },
} satisfies Meta<typeof AppRoutes>

export default meta
type Story = StoryObj<typeof meta>

export const HomeLinksToStudy: Story = {
  parameters: { initialEntries: [turkishPaths.home] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: /Estude o alfabeto/ }))
    await expect(await canvas.findByRole('region', { name: 'Nível 1' })).toBeVisible()
  },
}

export const BookStatusFollowsItsChapters: Story = {
  parameters: { initialEntries: [turkishPaths.study] },
  play: async ({ canvas, userEvent }) => {
    const shelf = () => within(canvas.getByRole('region', { name: 'Nível 1' }))
    const openBook = () => userEvent.click(shelf().getByRole('link', { name: /Alfabeto/ }))
    const back = async () => userEvent.click(await canvas.findByRole('link', { name: 'Voltar' }))
    const finish = async (chapter: RegExp) => {
      await userEvent.click(await canvas.findByRole('link', { name: chapter }))
      await userEvent.click(await canvas.findByRole('button', { name: 'Finalizar capítulo' }))
      await back()
    }
    const newBooks = TURKISH_LEVELS[0].books.filter((book) => !book.comingSoon && getBookStatus(book, {}) === 'new')
    await expect(shelf().getAllByRole('link', { name: /Novo/ })).toHaveLength(newBooks.length)

    await openBook()
    await expect(await canvas.findAllByRole('link', { name: /Novo/ })).toHaveLength(7)
    await back()
    await expect(await canvas.findByRole('link', { name: /Alfabeto.*Novo/ })).toBeVisible()

    await openBook()
    await userEvent.click(await canvas.findByRole('link', { name: /Vogais/ }))
    await back()
    await expect(await canvas.findByRole('link', { name: /Vogais/ })).toHaveTextContent('Lendo')
    await back()
    await expect(await canvas.findByRole('link', { name: /Alfabeto.*Lendo/ })).toBeVisible()

    await openBook()
    await finish(/Vogais/)
    await finish(/Consoantes/)
    await back()
    await expect(await canvas.findByRole('link', { name: /Alfabeto.*Lendo/ })).toBeVisible()

    await openBook()
    for (const chapter of [/Introdução/, /As 29 letras/, /Pronúncia/, /Regras ortográficas/, /Formação de sílabas/]) {
      await finish(chapter)
    }
    await back()
    await expect(await canvas.findByRole('link', { name: /Alfabeto.*Concluído/ })).toBeVisible()

    await openBook()
    await userEvent.click(await canvas.findByRole('link', { name: /Vogais/ }))
    await userEvent.click(await canvas.findByRole('button', { name: 'Marcar como não concluído' }))
    await back()
    await back()
    await expect(await canvas.findByRole('link', { name: /Alfabeto.*Lendo/ })).toBeVisible()
  },
}

export const BackKeepsTheStatusFilter: Story = {
  parameters: { initialEntries: [`${turkishPaths.study}?status=new`] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('link', { name: /Alfabeto/ }))
    await userEvent.click(await canvas.findByRole('link', { name: /Introdução/ }))
    await expect(await canvas.findByRole('button', { name: 'Finalizar capítulo' })).toBeVisible()
    await userEvent.click(canvas.getByRole('link', { name: 'Voltar' }))
    await userEvent.click(await canvas.findByRole('link', { name: 'Voltar' }))
    await expect(await canvas.findByRole('button', { name: 'Novos' })).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.queryByRole('link', { name: /Alfabeto/ })).toBeNull()
  },
}

export const NumbersLinkOpensTheLettersChapter: Story = {
  parameters: { initialEntries: [`${turkishPaths.chapter('numbers', 'chapter-1')}?status=new`] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('link', { name: /As 29 letras do alfabeto, no livro/ }))
    await expect(await canvas.findByRole('table', { name: 'As 29 letras do alfabeto turco' })).toBeVisible()
    await expect(canvas.queryByRole('link', { name: 'Voltar aos Números' })).toBeNull()
  },
}

export const BackReturnsToTheNumbersChapterKeepingTheFilters: Story = {
  parameters: { initialEntries: [`${turkishPaths.chapter('numbers', 'chapter-1')}?status=new`] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('link', { name: /As 29 letras do alfabeto, no livro/ }))
    await userEvent.click(await canvas.findByRole('link', { name: 'Voltar' }))
    await expect(await canvas.findByRole('link', { name: /As 29 letras do alfabeto, no livro/ })).toBeVisible()
    await userEvent.click(canvas.getByRole('link', { name: 'Voltar' }))
    await userEvent.click(await canvas.findByRole('link', { name: 'Voltar' }))
    await expect(await canvas.findByRole('button', { name: 'Novos' })).toHaveAttribute('aria-pressed', 'true')
  },
}

export const BackGoesToTheBookWithoutTheNumbersOrigin: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-2')] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('link', { name: 'Voltar' }))
    await expect(await canvas.findByRole('link', { name: /Introdução/ })).toBeVisible()
  },
}

export const ChangingPageOpensAtTheTop: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-7')] },
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByText('Conteúdo em revisão')).toBeVisible()
    const scroller = canvas.getByRole('link', { name: 'Voltar' }).closest('main')!
    scroller.scrollTop = 1500
    await expect(scroller.scrollTop).toBeGreaterThan(0)
    await userEvent.click(canvas.getByRole('link', { name: 'Voltar' }))
    await expect(await canvas.findByRole('link', { name: /Introdução/ })).toBeVisible()
    await waitFor(() => expect(scroller.scrollTop).toBe(0))
  },
}

export const FutureBooksAreDisabledWithComingSoon: Story = {
  parameters: { initialEntries: [turkishPaths.study] },
  play: async ({ canvas }) => {
    const shelf = within(await canvas.findByRole('region', { name: 'Nível 1' }))
    await expect(shelf.getByText('Saudações e despedidas')).toBeVisible()
    await expect(shelf.getByText('Apresentações')).toBeVisible()
    await expect(shelf.getAllByText('Em breve')).toHaveLength(2)
    await expect(shelf.queryByRole('link', { name: /Saudações/ })).toBeNull()
    await expect(shelf.queryByRole('link', { name: /Apresentações/ })).toBeNull()
    await expect(shelf.getByRole('link', { name: /Alfabeto/ })).toBeVisible()
  },
}

export const FutureBooksDoNotAppearInStatusFilters: Story = {
  parameters: { initialEntries: [`${turkishPaths.study}?status=new`] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('link', { name: /Alfabeto/ })).toBeVisible()
    await expect(canvas.queryByText('Saudações e despedidas')).toBeNull()
    await expect(canvas.queryByText('Em breve')).toBeNull()
  },
}

export const AlphabetChapterShowsItsContent: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-2')] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Conteúdo em revisão')).toBeVisible()
    await expect(canvas.getByRole('table', { name: 'As 29 letras do alfabeto turco' })).toBeVisible()
    await expect(canvas.getAllByRole('row')).toHaveLength(30)
    await expect(canvas.getByRole('button', { name: 'Referências (2)' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Finalizar capítulo' })).toBeVisible()
  },
}

export const VowelsChapterClassifiesTheEightVowels: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-3')] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Conteúdo em revisão')).toBeVisible()
    await expect(canvas.getByRole('table', { name: 'Classificação das oito vogais turcas' })).toBeVisible()
    await expect(canvas.getAllByRole('row')).toHaveLength(9)
    await expect(canvas.getByText('Não são a mesma letra')).toBeVisible()
  },
}

export const ConsonantsChapterHighlightsTheSpecialSounds: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-4')] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Conteúdo em revisão')).toBeVisible()
    await expect(canvas.getByRole('table', { name: 'Consoantes que merecem atenção' })).toBeVisible()
    await expect(canvas.getAllByRole('row')).toHaveLength(7)
    await expect(canvas.getByRole('button', { name: 'Finalizar capítulo' })).toBeVisible()
  },
}

export const PronunciationChapterListsTheSoundOfEveryLetter: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-5')] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Conteúdo em revisão')).toBeVisible()
    await expect(canvas.getByRole('table', { name: 'Sons das 29 letras do alfabeto turco' })).toBeVisible()
    await expect(canvas.getByRole('table', { name: 'Comportamento do Ğ por contexto' })).toBeVisible()
  },
}

export const SpellingChapterConvertsCaseWithTheTurkishRules: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-6')] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Conteúdo em revisão')).toBeVisible()
    const table = canvas.getByRole('table', { name: 'Conversão entre maiúsculas e minúsculas' })
    await expect(table).toHaveTextContent('İŞ')
    await expect(table).toHaveTextContent('IŞIK')
  },
}

export const SyllablesChapterTeachesToSplitAndRead: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-7')] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Conteúdo em revisão')).toBeVisible()
    await expect(canvas.getByRole('table', { name: 'Estruturas de sílaba frequentes' })).toBeVisible()
    await expect(canvas.getByRole('table', { name: 'Uma palavra com cada vogal' })).toBeVisible()
    await expect(canvas.getByRole('table', { name: 'Palavras com letras especiais' })).toBeVisible()
    await expect(canvas.getByText('Nem toda palavra segue um único padrão')).toBeVisible()
  },
}

export const ChaptersWithAudioExplainTheSyntheticVoice: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-7')] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Áudio com voz sintética')).toBeVisible()
    await expect(canvas.getAllByRole('button', { name: /em turco \(voz sintética\)/ }).length).toBeGreaterThan(10)
    await expect(canvas.getByRole('button', { name: 'Ouvir "Bu bir ev." em turco (voz sintética)' })).toBeVisible()
  },
}

export const LetterNamesHaveAudio: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-2')] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('button', { name: 'Ouvir "yumuşak ge" em turco (voz sintética)' })).toBeVisible()
  },
}

export const ChapterHasAButtonToGoBackToTheTop: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-7')] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByText('Conteúdo em revisão')).toBeVisible()
    await expect(canvas.queryByRole('button', { name: 'Voltar ao topo' })).toBeNull()
    const scroller = canvas.getByRole('link', { name: 'Voltar' }).closest('main')!
    scroller.scrollTop = 1500
    scroller.dispatchEvent(new Event('scroll'))
    await expect(await canvas.findByRole('button', { name: 'Voltar ao topo' })).toBeVisible()
  },
}

export const EveryLevelBecomesAShelfWithItsFilter: Story = {
  parameters: { initialEntries: [turkishPaths.study] },
  play: async ({ canvas }) => {
    await expect(await canvas.findAllByRole('region')).toHaveLength(TURKISH_LEVELS.length)
    const filter = canvas.queryByRole('group', { name: 'Filtrar por prateleira' })
    if (TURKISH_LEVELS.length > 1) {
      await expect(within(filter!).getAllByRole('button')).toHaveLength(TURKISH_LEVELS.length + 1)
      for (const level of TURKISH_LEVELS) {
        await expect(within(filter!).getByRole('button', { name: level.title })).toBeVisible()
      }
    } else {
      await expect(filter).toBeNull()
    }
  },
}

const withProgress = () =>
  localStorage.setItem(
    CHAPTERS_STORAGE_KEY,
    JSON.stringify({
      'alphabet/chapter-1': 'done',
      'alphabet/chapter-2': 'reading',
      'greetings/chapter-1': 'reading',
    }),
  )

const stored = () => JSON.parse(localStorage.getItem(CHAPTERS_STORAGE_KEY) ?? '{}') as Record<string, string>

export const ResetBookProgressAfterConfirming: Story = {
  parameters: { initialEntries: [turkishPaths.book('alphabet')] },
  beforeEach: withProgress,
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByRole('link', { name: /Introdução/ })).toHaveTextContent('Concluído')
    await userEvent.click(canvas.getByRole('button', { name: 'Ações do livro Alfabeto' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Reiniciar progresso do livro' }))
    const dialog = await screen.findByRole('alertdialog')
    await expect(within(dialog).getByText('Reiniciar o livro Alfabeto?')).toBeVisible()
    await expect(within(dialog).getByText(/dos 7 capítulos/)).toBeVisible()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Reiniciar' }))
    await waitFor(() => expect(canvas.getAllByRole('link', { name: /Novo/ })).toHaveLength(7))
    await expect(canvas.queryByRole('button', { name: 'Ações do livro Alfabeto' })).toBeNull()
    await expect(stored()).toEqual({ 'greetings/chapter-1': 'reading' })
  },
}

export const CancelingKeepsTheBookProgress: Story = {
  parameters: { initialEntries: [turkishPaths.book('alphabet')] },
  beforeEach: withProgress,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Ações do livro Alfabeto' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Reiniciar progresso do livro' }))
    await userEvent.click(within(await screen.findByRole('alertdialog')).getByRole('button', { name: 'Cancelar' }))
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await expect(canvas.getByRole('link', { name: /Introdução/ })).toHaveTextContent('Concluído')
    await expect(stored()).toHaveProperty('alphabet/chapter-1', 'done')
  },
}

export const BookWithoutProgressHasNoResetMenu: Story = {
  parameters: { initialEntries: [turkishPaths.book('alphabet')] },
  play: async ({ canvas }) => {
    await expect(await canvas.findAllByRole('link', { name: /Novo/ })).toHaveLength(7)
    await expect(canvas.queryByRole('button', { name: 'Ações do livro Alfabeto' })).toBeNull()
  },
}

export const ResetShelfProgressAfterConfirming: Story = {
  parameters: { initialEntries: [turkishPaths.study] },
  beforeEach: withProgress,
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByRole('link', { name: /Alfabeto.*Lendo/ })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Ações da estante Nível 1' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Reiniciar progresso da estante' }))
    const dialog = await screen.findByRole('alertdialog')
    await expect(within(dialog).getByText('Reiniciar a estante Nível 1?')).toBeVisible()
    await userEvent.click(within(dialog).getByRole('button', { name: 'Reiniciar' }))
    await waitFor(() => expect(canvas.getByRole('link', { name: /Alfabeto.*Novo/ })).toBeVisible())
    await expect(canvas.queryByRole('button', { name: 'Ações da estante Nível 1' })).toBeNull()
    await expect(stored()).toEqual({})
  },
}

export const ShelfWithoutProgressHasNoResetMenu: Story = {
  parameters: { initialEntries: [turkishPaths.study] },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('region', { name: 'Nível 1' })).toBeVisible()
    await expect(canvas.queryByRole('button', { name: 'Ações da estante Nível 1' })).toBeNull()
  },
}

export const SoundsChapterCitesWikipediaAsSupport: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-5')] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole('button', { name: 'Referências (2)' }))
    await expect(canvas.getByRole('heading', { name: 'Embasa este capítulo' })).toBeVisible()
    await expect(canvas.getByRole('link', { name: /Wikipedia/ })).toHaveAttribute('href', 'https://en.wikipedia.org/wiki/Turkish_alphabet')
    await expect(canvas.getByRole('heading', { name: 'Base do livro, a conferir na revisão' })).toBeVisible()
    await expect(canvas.getByRole('link', { name: /Yunus Emre/ })).toBeVisible()
  },
}

export const ReferencesStartClosedInEveryChapter: Story = {
  parameters: { initialEntries: [turkishPaths.chapter('alphabet', 'chapter-3')] },
  play: async ({ canvas }) => {
    const trigger = await canvas.findByRole('button', { name: /Referências/ })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByRole('heading', { name: 'Embasa este capítulo' })).toBeNull()
  },
}
