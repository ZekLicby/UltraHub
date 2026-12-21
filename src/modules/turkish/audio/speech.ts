export type SpeakResult = 'playing' | 'unsupported' | 'no-voice'

export const TURKISH_LANG = 'tr-TR'
export const DEFAULT_TURKISH_RATE = 0.8

const synthesis = (): SpeechSynthesis | undefined =>
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : undefined

export function findTurkishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  return voices.find((voice) => voice.lang.toLowerCase().replace('_', '-').startsWith('tr'))
}

export function speakTurkish(text: string, rate = DEFAULT_TURKISH_RATE): SpeakResult {
  const engine = synthesis()
  if (!engine) return 'unsupported'
  const voices = engine.getVoices()
  const voice = findTurkishVoice(voices)
  if (voices.length > 0 && !voice) return 'no-voice'
  engine.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = TURKISH_LANG
  utterance.rate = rate
  if (voice) utterance.voice = voice
  engine.speak(utterance)
  return 'playing'
}
