import { describe, expect, it } from 'vitest'

const stories = import.meta.glob<string>('./**/*.stories.tsx', { query: '?raw', import: 'default', eager: true })

describe('story files', () => {
  it('are found', () => {
    expect(Object.keys(stories).length).toBeGreaterThan(0)
  })

  it('do not add a router, since the Storybook preview already provides one', () => {
    const nested = Object.entries(stories)
      .filter(([, source]) => /<(MemoryRouter|BrowserRouter|HashRouter|RouterProvider)\b/.test(source))
      .map(([file]) => file)

    expect(nested).toEqual([])
  })
})
