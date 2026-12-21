import { describe, expect, it } from 'vitest'
import { findPageByPath, japanesePaths } from './pages'

describe('Japanese level routes', () => {
  it('resolves a course page with a level parameter in the AppShell', () => {
    expect(findPageByPath(japanesePaths.courseForLevel('N4'))?.id).toBe('japanese-course')
  })

  it('resolves a level-specific checkpoint page', () => {
    expect(findPageByPath(japanesePaths.checkpointForLevel('N4'))?.id).toBe('japanese-checkpoint')
  })
})
