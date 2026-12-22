import { describe, expect, it } from 'vitest'
import { pickActiveSection } from './activeSection'

const sections = [
  { id: 'a', top: -400 },
  { id: 'b', top: 40 },
  { id: 'c', top: 300 },
]
const middle = { scrollTop: 500, clientHeight: 600, scrollHeight: 2000 }
const bottom = { scrollTop: 1400, clientHeight: 600, scrollHeight: 2000 }

describe('pickActiveSection', () => {
  it('returns nothing without sections', () => {
    expect(pickActiveSection([], middle, 96)).toBeUndefined()
  })

  it('picks the last section that passed the offset line', () => {
    expect(pickActiveSection(sections, middle, 96)).toBe('b')
  })

  it('picks the first section before anything passed the line', () => {
    expect(pickActiveSection([{ id: 'a', top: 200 }, { id: 'b', top: 500 }], { ...middle, scrollTop: 0 }, 96)).toBe('a')
  })

  it('picks the last section when scrolled to the end even if it never reaches the line', () => {
    expect(pickActiveSection(sections, bottom, 96)).toBe('c')
  })

  it('tolerates a couple of pixels from the end', () => {
    expect(pickActiveSection(sections, { ...bottom, scrollTop: 1399 }, 96)).toBe('c')
  })

  it('does not treat a page that does not scroll as being at the end', () => {
    expect(pickActiveSection(sections, { scrollTop: 0, clientHeight: 2000, scrollHeight: 2000 }, 96)).toBe('b')
  })
})
