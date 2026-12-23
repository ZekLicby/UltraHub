import illustrations from '../../../modules/japanese/data/writing/illustrations.svg?url'
import type { WritingWord } from '../../../modules/japanese/data/writingVocabulary'

export function WordPicture({ word, decorative }: { word: WritingWord; decorative?: boolean }) {
  return (
    <svg viewBox="0 0 32 32" role="img" aria-label={word.meaning} aria-hidden={decorative} focusable="false">
      <use href={`${illustrations}#${word.cue}`} />
    </svg>
  )
}
