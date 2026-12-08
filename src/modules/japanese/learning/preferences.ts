import { fontSizes } from '../../../tokens'

export const JAPANESE_PREFERENCES_STORAGE_KEY = 'ultrahub-japanese-preferences'

export interface JapanesePreferences {
  dailyGoalMinutes: number
  romajiSupport: 'hidden' | 'temporary'
  audioBeforeReveal: boolean
  audioSpeed: 0.8 | 1 | 1.2
  textSize: 12 | 16 | 18
  highContrast: boolean
  reducedMotion: boolean
}

export const DEFAULT_JAPANESE_PREFERENCES: JapanesePreferences = {
  dailyGoalMinutes: 25,
  romajiSupport: 'hidden',
  audioBeforeReveal: true,
  audioSpeed: 1,
  textSize: 16,
  highContrast: false,
  reducedMotion: false,
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

export function readJapanesePreferences(): JapanesePreferences {
  try {
    const stored = localStorage.getItem(JAPANESE_PREFERENCES_STORAGE_KEY)
    if (!stored) return DEFAULT_JAPANESE_PREFERENCES
    const parsed: unknown = JSON.parse(stored)
    if (!isRecord(parsed)) return DEFAULT_JAPANESE_PREFERENCES
    const goal = parsed.dailyGoalMinutes
    return {
      dailyGoalMinutes:
        typeof goal === 'number' && [5, 10, 15, 20, 25, 30, 45, 60].includes(goal)
          ? goal
          : DEFAULT_JAPANESE_PREFERENCES.dailyGoalMinutes,
      romajiSupport: parsed.romajiSupport === 'temporary' ? 'temporary' : 'hidden',
      audioBeforeReveal: parsed.audioBeforeReveal !== false,
      audioSpeed: parsed.audioSpeed === 0.8 || parsed.audioSpeed === 1.2 ? parsed.audioSpeed : 1,
      textSize: parsed.textSize === 12 || parsed.textSize === 18
        ? parsed.textSize
        : parsed.largeText === true
          ? 18
          : 16,
      highContrast: parsed.highContrast === true,
      reducedMotion: parsed.reducedMotion === true,
    }
  } catch {
    return DEFAULT_JAPANESE_PREFERENCES
  }
}

export function writeJapanesePreferences(preferences: JapanesePreferences): boolean {
  try {
    localStorage.setItem(JAPANESE_PREFERENCES_STORAGE_KEY, JSON.stringify(preferences))
    return true
  } catch {
    return false
  }
}

export function applyJapanesePreferences(preferences: JapanesePreferences): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.dataset.highContrast = preferences.highContrast ? 'true' : 'false'
  root.dataset.reducedMotion = preferences.reducedMotion ? 'true' : 'false'

  Object.entries(fontSizes).forEach(([name, value]) => {
    const variable = `--font-size-${name}`
    if (preferences.textSize !== 16) root.style.setProperty(variable, `${Number.parseFloat(value) * (preferences.textSize / 16)}rem`)
    else root.style.removeProperty(variable)
  })
}
