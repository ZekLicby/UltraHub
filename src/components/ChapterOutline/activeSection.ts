export interface SectionPosition {
  id: string
  top: number
}

export interface ScrollState {
  scrollTop: number
  clientHeight: number
  scrollHeight: number
}

const BOTTOM_TOLERANCE = 2

export function pickActiveSection(sections: SectionPosition[], scroll: ScrollState, offset: number): string | undefined {
  if (sections.length === 0) return undefined
  const atBottom = scroll.scrollTop > 0 && scroll.scrollTop + scroll.clientHeight >= scroll.scrollHeight - BOTTOM_TOLERANCE
  if (atBottom) return sections[sections.length - 1].id
  let current = sections[0].id
  for (const section of sections) {
    if (section.top <= offset) current = section.id
  }
  return current
}
