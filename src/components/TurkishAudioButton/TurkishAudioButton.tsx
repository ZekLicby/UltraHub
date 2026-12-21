import { useState } from 'react'
import { Volume2 } from 'lucide-react'
import { IconButton } from '../IconButton/IconButton'
import { speakTurkish, type SpeakResult } from '../../modules/turkish/audio/speech'
import styles from './TurkishAudioButton.module.css'

export interface TurkishAudioButtonProps {
  text: string
  rate?: number
}

const MESSAGES: Record<Exclude<SpeakResult, 'playing'>, string> = {
  unsupported: 'Este navegador não tem áudio.',
  'no-voice': 'Seu sistema não tem voz em turco instalada.',
}

export function TurkishAudioButton({ text, rate }: TurkishAudioButtonProps) {
  const [problem, setProblem] = useState<Exclude<SpeakResult, 'playing'> | null>(null)

  const play = () => {
    const result = speakTurkish(text, rate)
    setProblem(result === 'playing' ? null : result)
  }

  return (
    <span className={styles.root}>
      <IconButton size="sm" label={`Ouvir "${text}" em turco (voz sintética)`} onClick={play}>
        <Volume2 size={16} aria-hidden="true" />
      </IconButton>
      {problem && (
        <span className={styles.message} role="status">
          {MESSAGES[problem]}
        </span>
      )}
    </span>
  )
}
