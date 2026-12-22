import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, waitFor, within } from 'storybook/test'
import { ChapterContent, type ChapterBlock } from './ChapterContent'

const blocks: ChapterBlock[] = [
  { type: 'heading', text: 'O alfabeto turco em números' },
  {
    type: 'paragraph',
    text: [
      'O turco moderno usa um alfabeto latino adaptado, com 29 letras. Letras como ',
      { foreign: 'Ç' },
      ', ',
      { foreign: 'Ğ' },
      ' e ',
      { foreign: 'Ş' },
      ' não existem no português.',
    ],
  },
  {
    type: 'table',
    caption: 'Características do alfabeto',
    columns: ['Característica', 'Informação'],
    rows: [
      ['Sistema de escrita', ['Alfabeto latino adaptado']],
      ['Quantidade de letras', ['29']],
      ['Vogais', ['8']],
      ['Consoantes', ['21']],
      ['Letras fora do alfabeto', [{ foreign: 'Q' }, ', ', { foreign: 'W' }, ' e ', { foreign: 'X' }]],
    ],
  },
  {
    type: 'callout',
    tone: 'info',
    title: 'Atenção à ordem',
    text: [{ foreign: 'I/ı' }, ' vem antes de ', { foreign: 'İ/i' }, ' na ordem alfabética turca.'],
  },
  {
    type: 'list',
    items: [
      ['Reconhecer as 29 letras.'],
      ['Distinguir vogais e consoantes.'],
      ['Diferenciar ', { foreign: 'I/ı' }, ' de ', { foreign: 'İ/i' }, '.'],
    ],
  },
  { type: 'heading', text: 'Exemplo' },
  {
    type: 'example',
    foreign: 'çay',
    translation: 'chá',
    focus: 'Ç/ç',
    note: ['O ', { foreign: 'ç' }, ' representa o som /tʃ/, como o "tch" de "tchau".'],
  },
]

const meta = {
  title: 'Components/ChapterContent',
  component: ChapterContent,
  tags: ['ai-generated'],
  parameters: { layout: 'padded' },
  args: {
    objective: ['Apresentar o sistema de escrita turco e as suas características gerais.'],
    blocks,
    sources: [
      { label: 'Türk Dil Kurumu — Ses, Harf ve Alfabe', url: 'https://tdk.gov.tr/icerik/yazim-kurallari/ses-harf-ve-alfabe/' },
      { label: 'Anotações de estudo' },
    ],
    inReview: true,
  },
} satisfies Meta<typeof ChapterContent>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Conteúdo em revisão')).toBeVisible()
    await expect(canvas.getByRole('heading', { name: 'Objetivo' })).toBeVisible()
    await expect(canvas.getByRole('heading', { name: 'O alfabeto turco em números' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: /Referências \(2\)/ })).toBeVisible()
  },
}

export const ForeignTextIsMarked: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('çay')).toHaveAttribute('lang', 'tr')
    await expect(canvas.getAllByText('Ç')[0]).toHaveAttribute('lang', 'tr')
    await expect(canvas.getByText('chá')).not.toHaveAttribute('lang')
  },
}

export const TableIsAccessible: Story = {
  play: async ({ canvas }) => {
    const table = canvas.getByRole('table', { name: 'Características do alfabeto' })
    await expect(within(table).getAllByRole('columnheader')).toHaveLength(2)
    await expect(within(table).getAllByRole('row')).toHaveLength(6)
    await expect(canvas.getByRole('region', { name: 'Características do alfabeto' })).toHaveAttribute('tabindex', '0')
  },
}

export const SourcesOpenSafely: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Referências/ }))
    const link = canvas.getByRole('link', { name: /Türk Dil Kurumu/ })
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    await expect(canvas.getByText('Anotações de estudo')).toBeVisible()
  },
}

export const WithoutReviewNoticeOrSources: Story = {
  args: { inReview: false, sources: [] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText('Conteúdo em revisão')).toBeNull()
    await expect(canvas.queryByRole('button', { name: /Referências/ })).toBeNull()
  },
}

export const Callouts: Story = {
  args: {
    blocks: [
      { type: 'callout', tone: 'info', title: 'Atenção', text: ['O ', { foreign: 'Ğ' }, ' não é sempre mudo.'] },
      { type: 'callout', tone: 'success', title: 'Você sabia?', text: ['O alfabeto latino foi adotado em 1928.'] },
      { type: 'callout', tone: 'danger', title: 'Erro comum', text: ['Tratar ', { foreign: 'I' }, ' e ', { foreign: 'İ' }, ' como a mesma letra.'] },
    ],
  },
}

export const OrderedList: Story = {
  args: {
    sources: [],
    blocks: [{ type: 'list', ordered: true, items: [['Observe a letra.'], ['Ouça o nome dela.'], ['Escreva em maiúscula e minúscula.']] }],
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('list')).toBeVisible()
    await expect(canvas.getAllByRole('listitem')).toHaveLength(3)
    await expect(canvas.getByRole('list').tagName).toBe('OL')
  },
}

export const WideTableScrollsOnMobile: Story = {
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  args: {
    blocks: [
      {
        type: 'table',
        caption: 'Classificação das vogais',
        columns: ['Vogal', 'Anterior ou posterior', 'Arredondamento', 'Altura', 'Observação'],
        rows: [
          [[{ foreign: 'a' }], ['Posterior'], ['Não arredondada'], ['Baixa'], ['Som aberto']],
          [[{ foreign: 'ü' }], ['Anterior'], ['Arredondada'], ['Alta'], ['Lábios arredondados']],
        ],
      },
    ],
  },
}

export const DarkTheme: Story = { globals: { theme: 'dark' } }

const longBlocks: ChapterBlock[] = Array.from({ length: 5 }, (_, section) => [
  { type: 'heading', text: `Seção ${section + 1}` } as ChapterBlock,
  ...Array.from({ length: 6 }, (_, index): ChapterBlock => ({
    type: 'paragraph',
    text: `Parágrafo ${index + 1} da seção ${section + 1}, com texto de apoio para o capítulo ficar longo.`,
  })),
]).flat()

const endingBlocks: ChapterBlock[] = [
  ...longBlocks.slice(0, 14),
  { type: 'heading', text: 'Penúltima seção' },
  { type: 'paragraph', text: 'Texto curto.' },
  { type: 'heading', text: 'Última seção' },
  { type: 'paragraph', text: 'Texto curto.' },
]

const inWidth = (width: string): Story['decorators'] => [
  (Story) => (
    <div data-testid="scroller" style={{ width, height: '50rem', overflowY: 'auto', background: 'var(--color-bg)', padding: 'var(--space-5)', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
        <Story />
      </div>
    </div>
  ),
]

export const WideScreenShowsTheOutlineBesideTheText: Story = {
  args: { blocks: longBlocks },
  decorators: inWidth('1300px'),
  play: async ({ canvas }) => {
    const nav = canvas.getByRole('navigation', { name: 'Neste capítulo' })
    const links = within(nav).getAllByRole('link')
    await expect(links).toHaveLength(5)
    await expect(links[0]).toBeVisible()
    await expect(within(nav).queryByRole('button', { name: 'Neste capítulo' })).toBeNull()
    const article = canvas.getByRole('article')
    await expect(nav.getBoundingClientRect().left).toBeGreaterThan(article.getBoundingClientRect().right)
  },
}

export const NarrowScreenCollapsesTheOutline: Story = {
  args: { blocks: longBlocks },
  decorators: inWidth('480px'),
  play: async ({ canvas, userEvent }) => {
    const nav = canvas.getByRole('navigation', { name: 'Neste capítulo' })
    const trigger = within(nav).getByRole('button', { name: 'Neste capítulo' })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(within(nav).queryAllByRole('link')).toHaveLength(0)
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(within(nav).getAllByRole('link')[0]).toBeVisible()
  },
}

export const OutlineLinkScrollsToTheSectionAndFocusesIt: Story = {
  args: { blocks: longBlocks },
  decorators: inWidth('1300px'),
  play: async ({ canvas, userEvent }) => {
    const scroller = canvas.getByTestId('scroller')
    const nav = canvas.getByRole('navigation', { name: 'Neste capítulo' })
    await userEvent.click(within(nav).getByRole('link', { name: 'Seção 4' }))
    await waitFor(() => expect(scroller.scrollTop).toBeGreaterThan(0))
    await expect(canvas.getByRole('heading', { name: 'Seção 4' })).toHaveFocus()
    await waitFor(() => expect(within(nav).getByRole('link', { name: 'Seção 4' })).toHaveAttribute('aria-current', 'location'))
  },
}

export const OutlineHighlightsTheSectionBeingRead: Story = {
  args: { blocks: longBlocks },
  decorators: inWidth('1300px'),
  play: async ({ canvas }) => {
    const scroller = canvas.getByTestId('scroller')
    const nav = canvas.getByRole('navigation', { name: 'Neste capítulo' })
    await expect(within(nav).getByRole('link', { name: 'Seção 1' })).toHaveAttribute('aria-current', 'location')
    const heading = canvas.getByRole('heading', { name: 'Seção 3' })
    scroller.scrollTop = heading.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 10
    scroller.dispatchEvent(new Event('scroll'))
    await waitFor(() => expect(within(nav).getByRole('link', { name: 'Seção 3' })).toHaveAttribute('aria-current', 'location'))
  },
}

export const WithoutEnoughSectionsThereIsNoOutline: Story = {
  args: { blocks: [{ type: 'heading', text: 'Única seção' }, { type: 'paragraph', text: 'Texto.' }] },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('navigation', { name: 'Neste capítulo' })).toBeNull()
  },
}

export const FooterAppearsAtTheEndOfTheText: Story = {
  args: { footer: <button type="button">Finalizar capítulo</button> },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Finalizar capítulo' })).toBeVisible()
  },
}

export const OutlineMarksTheLastSectionsEvenWhenTheyCannotReachTheTop: Story = {
  args: { blocks: endingBlocks },
  decorators: inWidth('1300px'),
  play: async ({ canvas, userEvent }) => {
    const nav = canvas.getByRole('navigation', { name: 'Neste capítulo' })
    for (const name of ['Penúltima seção', 'Última seção', 'Penúltima seção']) {
      await userEvent.click(within(nav).getByRole('link', { name }))
      await waitFor(() => expect(canvas.getByRole('heading', { name })).toHaveFocus())
      await new Promise((resolve) => setTimeout(resolve, 900))
      await expect(within(nav).getByRole('link', { name })).toHaveAttribute('aria-current', 'location')
      await expect(within(nav).getAllByRole('link').filter((link) => link.getAttribute('aria-current'))).toHaveLength(1)
    }
  },
}

export const OutlineFollowsTheClickWhenThePageIsAlreadyAtTheEnd: Story = {
  args: { blocks: endingBlocks },
  decorators: inWidth('1300px'),
  play: async ({ canvas, userEvent }) => {
    const scroller = canvas.getByTestId('scroller')
    const nav = canvas.getByRole('navigation', { name: 'Neste capítulo' })
    scroller.scrollTop = scroller.scrollHeight
    scroller.dispatchEvent(new Event('scroll'))
    await waitFor(() => expect(within(nav).getByRole('link', { name: 'Última seção' })).toHaveAttribute('aria-current', 'location'))
    await userEvent.click(within(nav).getByRole('link', { name: 'Penúltima seção' }))
    await new Promise((resolve) => setTimeout(resolve, 900))
    await expect(within(nav).getByRole('link', { name: 'Penúltima seção' })).toHaveAttribute('aria-current', 'location')
    await expect(within(nav).getByRole('link', { name: 'Última seção' })).not.toHaveAttribute('aria-current')
  },
}

export const ManualScrollReleasesTheClickedSection: Story = {
  args: { blocks: endingBlocks },
  decorators: inWidth('1300px'),
  play: async ({ canvas, userEvent }) => {
    const scroller = canvas.getByTestId('scroller')
    const nav = canvas.getByRole('navigation', { name: 'Neste capítulo' })
    await userEvent.click(within(nav).getByRole('link', { name: 'Seção 2' }))
    await new Promise((resolve) => setTimeout(resolve, 900))
    await expect(within(nav).getByRole('link', { name: 'Seção 2' })).toHaveAttribute('aria-current', 'location')
    scroller.dispatchEvent(new WheelEvent('wheel', { deltaY: 10 }))
    scroller.scrollTop = 0
    scroller.dispatchEvent(new Event('scroll'))
    await waitFor(() => expect(within(nav).getByRole('link', { name: 'Seção 1' })).toHaveAttribute('aria-current', 'location'))
  },
}

const groupedSources = [
  { label: 'Wikipedia — Turkish alphabet', url: 'https://en.wikipedia.org/wiki/Turkish_alphabet', role: 'supports' as const },
  { label: 'Türk Dil Kurumu', url: 'https://tdk.gov.tr/icerik/yazim-kurallari/ses-harf-ve-alfabe/', role: 'to-verify' as const },
  { label: 'Ketrez — A Student Grammar of Turkish', role: 'to-verify' as const },
]

export const ReferencesStartClosedAndOpenWithTheKeyboard: Story = {
  args: { sources: groupedSources },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Referências (3)' })
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByRole('link', { name: /Wikipedia/ })).toBeNull()
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByRole('link', { name: /Wikipedia/ })).toBeVisible()
    await userEvent.keyboard(' ')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  },
}

export const ReferencesAreSplitIntoTheTwoGroups: Story = {
  args: { sources: groupedSources },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /Referências/ }))
    await expect(canvas.getByRole('heading', { name: 'Embasa este capítulo' })).toBeVisible()
    await expect(canvas.getByRole('heading', { name: 'Base do livro, a conferir na revisão' })).toBeVisible()
    await expect(canvas.getAllByRole('list').at(-2)).toHaveTextContent('Wikipedia')
    await expect(canvas.getAllByRole('list').at(-1)).toHaveTextContent('Türk Dil Kurumu')
    await expect(canvas.getAllByRole('list').at(-1)).toHaveTextContent('Ketrez')
  },
}

export const EmptyGroupIsNotShown: Story = {
  args: { sources: [groupedSources[1]] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Referências (1)' }))
    await expect(canvas.queryByRole('heading', { name: 'Embasa este capítulo' })).toBeNull()
    await expect(canvas.getByRole('heading', { name: 'Base do livro, a conferir na revisão' })).toBeVisible()
  },
}
