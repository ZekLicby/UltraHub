import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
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
    await expect(canvas.getByRole('heading', { name: 'Fontes consultadas' })).toBeVisible()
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
  play: async ({ canvas }) => {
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
    await expect(canvas.queryByRole('heading', { name: 'Fontes consultadas' })).toBeNull()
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
