import { useState } from 'react'
import { useOutletContext } from 'react-router'
import { Box, Callout, RadioCardGroup, Select, Tag, Typography } from '../../components'
import {
  applyJapanesePreferences,
  readJapanesePreferences,
  writeJapanesePreferences,
  type JapanesePreferences,
} from '../../modules/japanese/learning/preferences'
import { useTheme, type ThemeMode } from '../../theme/useTheme'
import styles from './ProfileSettingsPage.module.css'

const goalOptions = [5, 10, 15, 20, 25, 30, 45, 60].map((minutes) => ({ value: String(minutes), label: `${minutes} minutos` }))

const themeOptions: { value: ThemeMode; label: string }[] = [
  { value: 'system', label: 'Sistema' },
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Escuro' },
]

const romajiOptions = [
  { value: 'hidden', label: 'Oculto' },
  { value: 'temporary', label: 'Dica opcional' },
] as const

const audioSpeedOptions = [
  { value: '0.8', label: '0,8×' },
  { value: '1', label: '1×' },
  { value: '1.2', label: '1,2×' },
]

const textSizeOptions = [
  { value: '12', label: '12 px' },
  { value: '16', label: '16 px' },
  { value: '18', label: '18 px' },
]

export function ProfileSettingsPage() {
  const { user } = useOutletContext<{ user: { name: string } }>()
  const [preferences, setPreferences] = useState(readJapanesePreferences)
  const [storageError, setStorageError] = useState(false)
  const [saved, setSaved] = useState(false)
  const { mode, setMode } = useTheme()
  const displayName = user?.name?.trim() || 'Estudante'
  const initials = displayName.slice(0, 1).toLocaleUpperCase('pt-BR')

  const updatePreferences = (changes: Partial<JapanesePreferences>) => {
    const next = { ...preferences, ...changes }
    setPreferences(next)
    applyJapanesePreferences(next)
    setStorageError(!writeJapanesePreferences(next))
    setSaved(true)
  }

  const updateToggle = (key: 'audioBeforeReveal' | 'highContrast' | 'reducedMotion') => {
    updatePreferences({ [key]: !preferences[key] })
  }

  return (
    <Box as="div" className={styles.page}>
      <Box as="header" className={styles.heading}>
        <Box as="div" className={styles.headingCopy}>
          <Typography as="h1" variant="display" size="2xl">Perfil e configurações</Typography>
          <Typography variant="body">Ajuste o ritmo, o apoio de leitura e a acessibilidade do seu estudo.</Typography>
        </Box>
      </Box>

      {storageError && <Callout tone="danger" role="alert">O navegador não permitiu salvar algumas preferências. Elas continuam ativas enquanto esta página estiver aberta.</Callout>}
      {saved && !storageError && <Callout tone="success" role="status">Preferências salvas neste navegador.</Callout>}

      <Box as="section" className={styles.account} aria-label="Perfil de aprendizagem">
        <span className={styles.avatar} aria-hidden="true">{initials}</span>
        <Box as="div" className={styles.accountCopy}>
          <Typography as="h2" variant="subtitle">{displayName}</Typography>
          <Typography variant="caption">Perfil local · aprendizagem de japonês</Typography>
        </Box>
        <Tag size="sm" color="blue">N5 · trilha atual</Tag>
      </Box>

      <Box as="div" className={styles.settingsGrid}>
        <Box as="section" className={styles.section} aria-labelledby="study-title">
          <Box as="div" className={styles.sectionTitle}><Typography id="study-title" as="h2" variant="subtitle">Plano de estudo</Typography><Typography variant="caption">Metas e conteúdo disponíveis.</Typography></Box>
          <Select
            label="Meta diária"
            value={String(preferences.dailyGoalMinutes)}
            options={goalOptions}
            onChange={(event) => updatePreferences({ dailyGoalMinutes: Number(event.target.value) })}
            fullWidth
          />
          <Select
            label="Idioma em estudo"
            value="ja"
            options={[{ value: 'ja', label: 'Japonês' }]}
            disabled
            helperText="A trilha atual trabalha conteúdos iniciais de japonês."
            fullWidth
          />
          <Box as="div" className={styles.levelSummary}>
            <Tag size="sm" color="blue">JLPT N5</Tag>
            <Typography variant="caption">A lição disponível ensina leitura, vocabulário contextual e a forma 〜て.</Typography>
          </Box>
        </Box>

        <Box as="section" className={styles.section} aria-labelledby="reading-title">
          <Box as="div" className={styles.sectionTitle}><Typography id="reading-title" as="h2" variant="subtitle">Preferências de estudo</Typography><Typography variant="caption">Reduza apoios gradualmente e pratique com áudio.</Typography></Box>
          <RadioCardGroup
            legend="Apoio de romaji"
            options={romajiOptions}
            value={preferences.romajiSupport}
            onValueChange={(value) => updatePreferences({ romajiSupport: value })}
          />
          <label className={styles.checkRow}>
            <input type="checkbox" checked={preferences.audioBeforeReveal} onChange={() => updateToggle('audioBeforeReveal')} />
            <span><Typography variant="label">Ouvir antes de revelar</Typography><Typography variant="caption">Incentiva a tentativa de compreensão auditiva.</Typography></span>
          </label>
          <RadioCardGroup
            legend="Velocidade do áudio"
            options={audioSpeedOptions}
            value={String(preferences.audioSpeed)}
            onValueChange={(value) => updatePreferences({ audioSpeed: Number(value) as JapanesePreferences['audioSpeed'] })}
          />
        </Box>

        <Box as="section" className={styles.section} aria-labelledby="theme-title">
          <Box as="div" className={styles.sectionTitle}><Typography id="theme-title" as="h2" variant="subtitle">Aparência</Typography><Typography variant="caption">Usa as cores e o tema do UltraHub.</Typography></Box>
          <RadioCardGroup legend="Tema da interface" options={themeOptions} value={mode} onValueChange={setMode} />
        </Box>

        <Box as="section" className={styles.section} aria-labelledby="accessibility-title">
          <Box as="div" className={styles.sectionTitle}><Typography id="accessibility-title" as="h2" variant="subtitle">Acessibilidade</Typography><Typography variant="caption">Ajustes aplicados à interface.</Typography></Box>
          <RadioCardGroup
            legend="Tamanho do texto"
            options={textSizeOptions}
            value={String(preferences.textSize)}
            onValueChange={(value) => updatePreferences({ textSize: Number(value) as JapanesePreferences['textSize'] })}
          />
          <label className={styles.checkRow}>
            <input type="checkbox" checked={preferences.highContrast} onChange={() => updateToggle('highContrast')} />
            <span><Typography variant="label">Contraste reforçado</Typography><Typography variant="caption">Dá mais destaque a bordas e textos secundários.</Typography></span>
          </label>
          <label className={styles.checkRow}>
            <input type="checkbox" checked={preferences.reducedMotion} onChange={() => updateToggle('reducedMotion')} />
            <span><Typography variant="label">Reduzir animações</Typography><Typography variant="caption">Diminui transições e movimentos da interface.</Typography></span>
          </label>
        </Box>
      </Box>

      <Typography variant="caption">Preferências, frases salvas e progresso são armazenados localmente neste dispositivo.</Typography>
    </Box>
  )
}
