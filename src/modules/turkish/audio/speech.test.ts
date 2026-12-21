import { afterEach, describe, expect, it, vi } from 'vitest'
import { findTurkishVoice, speakTurkish } from './speech'

const voice = (lang: string, name = lang) => ({ lang, name }) as SpeechSynthesisVoice

class FakeUtterance {
  text: string
  lang = ''
  rate = 1
  voice: SpeechSynthesisVoice | null = null
  constructor(text: string) {
    this.text = text
  }
}

const install = (voices: SpeechSynthesisVoice[]) => {
  const engine = { getVoices: () => voices, cancel: vi.fn(), speak: vi.fn() }
  vi.stubGlobal('window', { speechSynthesis: engine })
  vi.stubGlobal('SpeechSynthesisUtterance', FakeUtterance)
  return engine
}

afterEach(() => vi.unstubAllGlobals())

describe('findTurkishVoice', () => {
  it('finds voices whose language starts with tr', () => {
    expect(findTurkishVoice([voice('pt-BR'), voice('tr-TR', 'Filiz')])?.name).toBe('Filiz')
    expect(findTurkishVoice([voice('tr_TR')])).toBeDefined()
  })

  it('returns nothing when no voice is turkish', () => {
    expect(findTurkishVoice([voice('pt-BR'), voice('ja-JP')])).toBeUndefined()
  })
})

describe('speakTurkish', () => {
  it('reports when the browser has no speech synthesis', () => {
    vi.stubGlobal('window', {})
    expect(speakTurkish('ev')).toBe('unsupported')
  })

  it('refuses to speak with a wrong voice when voices are loaded but none is turkish', () => {
    const engine = install([voice('pt-BR'), voice('en-US')])
    expect(speakTurkish('ev')).toBe('no-voice')
    expect(engine.speak).not.toHaveBeenCalled()
  })

  it('speaks with the turkish voice, at a slower rate', () => {
    const turkish = voice('tr-TR', 'Filiz')
    const engine = install([voice('pt-BR'), turkish])
    expect(speakTurkish('şeker')).toBe('playing')
    const spoken = engine.speak.mock.calls[0][0] as FakeUtterance
    expect(spoken.text).toBe('şeker')
    expect(spoken.lang).toBe('tr-TR')
    expect(spoken.voice).toBe(turkish)
    expect(spoken.rate).toBeLessThan(1)
    expect(engine.cancel).toHaveBeenCalled()
  })

  it('still tries to speak when the voice list has not loaded yet', () => {
    const engine = install([])
    expect(speakTurkish('ev')).toBe('playing')
    expect((engine.speak.mock.calls[0][0] as FakeUtterance).lang).toBe('tr-TR')
  })
})
