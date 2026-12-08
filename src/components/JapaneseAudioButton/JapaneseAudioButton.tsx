import { useState } from 'react'
import { Volume2 } from 'lucide-react'
import { Button } from '../Button/Button'
import { Typography } from '../Typography/Typography'
import { speakJapanese } from '../../modules/japanese/audio/speech'
import { readJapanesePreferences } from '../../modules/japanese/learning/preferences'
import styles from './JapaneseAudioButton.module.css'

export interface JapaneseAudioButtonProps {
  text: string
  label?: string
  rate?: number
}

export function JapaneseAudioButton({ text, label = 'Ouvir em japonês', rate }: JapaneseAudioButtonProps) {
  const [unavailable, setUnavailable] = useState(false)

  const play = () => setUnavailable(!speakJapanese(text, rate ?? readJapanesePreferences().audioSpeed))

  return (
    <span className={styles.root}>
      <Button variant="outline" size="sm" startIcon={<Volume2 size={16} aria-hidden="true" />} onClick={play}>
        {label}
      </Button>
      {unavailable && (
        <Typography as="span" variant="caption" role="status">
          Áudio indisponível neste navegador.
        </Typography>
      )}
    </span>
  )
}
