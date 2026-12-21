import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'
import { BookCard } from './BookCard'

const meta = {
  title: 'Components/BookCard',
  component: BookCard,
  tags: ['ai-generated'],
  args: { title: 'Saudações', to: '/destino' },
} satisfies Meta<typeof BookCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: /Saudações/ })
    await expect(link).toHaveAttribute('href', '/destino')
    await userEvent.tab()
    await expect(link).toHaveFocus()
  },
}

export const LongTitle: Story = {
  args: { title: 'Pedindo ajuda em uma emergência' },
}

export const ComingSoon: Story = {
  args: { to: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Em breve')).toBeVisible()
    await expect(canvas.queryByRole('link')).toBeNull()
  },
}

const hoverSelectors = (): string[] => {
  const found: string[] = []
  const visit = (rules: CSSRuleList) => {
    for (const rule of Array.from(rules)) {
      if (rule instanceof CSSStyleRule && rule.selectorText.includes(':hover') && rule.style.transform && rule.style.transform !== 'none') {
        found.push(rule.selectorText)
      }
      else if ('cssRules' in rule) visit((rule as CSSGroupingRule).cssRules)
    }
  }
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      visit(sheet.cssRules)
    } catch {
      continue
    }
  }
  return found
}

const reactsToHover = (element: Element) =>
  hoverSelectors().some((selector) =>
    selector.split(',').some((part) => element.matches(part.replace(/:hover/g, '').trim())),
  )

export const ComingSoonHasNoHoverEffect: Story = {
  args: { to: undefined, title: 'Saudações' },
  play: async ({ canvas }) => {
    const book = canvas.getByText('Em breve').closest('[data-soon]') as HTMLElement
    const cover = canvas.getByText('Saudações').parentElement as HTMLElement
    await expect(reactsToHover(book)).toBe(false)
    await expect(reactsToHover(cover)).toBe(false)
    await expect(getComputedStyle(book).cursor).toBe('default')
  },
}

export const AvailableBookReactsToHover: Story = {
  play: async ({ canvas }) => {
    const book = canvas.getByRole('link', { name: /Saudações/ })
    const cover = canvas.getByText('Saudações').parentElement as HTMLElement
    await expect(reactsToHover(book)).toBe(true)
    await expect(reactsToHover(cover)).toBe(true)
  },
}

export const Numbered: Story = {
  args: { number: 2 },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('#2')).toBeVisible()
  },
}

export const Reading: Story = {
  args: { status: 'reading' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /Lendo/ })).toBeVisible()
  },
}

export const Done: Story = {
  args: { status: 'done' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: /Concluído/ })).toBeVisible()
  },
}
