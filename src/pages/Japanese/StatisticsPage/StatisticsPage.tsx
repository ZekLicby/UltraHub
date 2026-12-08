import { ChartNoAxesColumnIncreasing, Clock3, Flame, Languages, Target } from 'lucide-react'
import { Box, Callout, ProgressBar, Tag, Typography } from '../../../components'
import { buildJapaneseOverview, getJapaneseSkillLabel } from '../../../modules/japanese/learning/analytics'
import { readJapaneseLearningData } from '../../../modules/japanese/learning/progress'
import type { JapaneseActivitySkill } from '../../../modules/japanese/learning/types'
import styles from './StatisticsPage.module.css'

const dateLabel = (value: string) =>
  new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value))

const formatStudyTime = (minutes: number) => {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  return remainingMinutes ? `${hours} h ${remainingMinutes} min` : `${hours} h`
}

function summarizeSkills(skills: ReturnType<typeof buildJapaneseOverview>['skills'], ids: JapaneseActivitySkill[]) {
  const selected = skills.filter((skill) => ids.includes(skill.skill))
  const sessions = selected.reduce((total, skill) => total + skill.sessions, 0)
  const minutes = selected.reduce((total, skill) => total + skill.minutes, 0)
  const scored = selected.filter((skill) => skill.accuracy !== null && skill.evaluations > 0)
  const evaluationCount = scored.reduce((total, skill) => total + skill.evaluations, 0)
  const accuracy = evaluationCount
    ? Math.round(scored.reduce((total, skill) => total + (skill.accuracy ?? 0) * skill.evaluations, 0) / evaluationCount)
    : null
  return { sessions, minutes, accuracy }
}

export function StatisticsPage() {
  const learningData = readJapaneseLearningData()
  const overview = buildJapaneseOverview(learningData)
  const maxMinutes = Math.max(...overview.weekly.map((day) => day.minutes), 1)
  const hasActivity = overview.recentActivities.length > 0 || learningData.reviews.length > 0 || overview.totalMinutes > 0
  const skills = [
    { label: 'Escuta', ids: ['listening'] as JapaneseActivitySkill[] },
    { label: 'Leitura', ids: ['reading', 'grammar'] as JapaneseActivitySkill[] },
    { label: 'Fala', ids: ['pronunciation', 'conversation'] as JapaneseActivitySkill[] },
    { label: 'Escrita', ids: ['writing'] as JapaneseActivitySkill[] },
  ].map((skill) => ({ ...skill, ...summarizeSkills(overview.skills, skill.ids) }))

  return (
    <Box as="div" className={styles.page}>
      <Box as="header" className={styles.heading}>
        <Box as="div" className={styles.headingCopy}>
          <Typography as="h1" variant="display" size="2xl">Estatísticas</Typography>
          <Typography variant="body">Seu ritmo nas últimas semanas.</Typography>
        </Box>
        <Tag size="sm" color="gray">Últimos 30 dias · dados deste dispositivo</Tag>
      </Box>

      {!hasActivity && (
        <Callout tone="info" title="As métricas aparecem conforme você estuda">
          Faça uma lição, prática ou revisão para começar seu histórico individual.
        </Callout>
      )}

      <Box as="div" className={styles.metricGrid}>
        <Box as="article" className={styles.metric}>
          <Clock3 size={18} aria-hidden="true" />
          <Typography variant="caption">Tempo de estudo · 30 dias</Typography>
          <Typography as="p" size="xl" weight="bold">{formatStudyTime(overview.minutesLast30Days)}</Typography>
        </Box>
        <Box as="article" className={styles.metric}>
          <Flame size={18} aria-hidden="true" />
          <Typography variant="caption">Sequência atual</Typography>
          <Typography as="p" size="xl" weight="bold">{overview.streakDays} {overview.streakDays === 1 ? 'dia' : 'dias'}</Typography>
        </Box>
        <Box as="article" className={styles.metric}>
          <Languages size={18} aria-hidden="true" />
          <Typography variant="caption">Conteúdo acompanhado pelo SRS</Typography>
          <Typography as="p" size="xl" weight="bold">{overview.trackedWords} palavras</Typography>
          <Typography variant="caption">{overview.trackedSentences} frases mineradas</Typography>
        </Box>
        <Box as="article" className={styles.metric}>
          <Target size={18} aria-hidden="true" />
          <Typography variant="caption">Recordação nas revisões · 30 dias</Typography>
          <Typography as="p" size="xl" weight="bold">{overview.accuracyLast30Days === null ? '—' : `${overview.accuracyLast30Days}%`}</Typography>
        </Box>
      </Box>

      <Box as="div" className={styles.contentGrid}>
        <Box as="section" className={styles.section} aria-labelledby="weekly-title">
          <Box as="div" className={styles.sectionTitle}>
            <Box as="div"><Typography id="weekly-title" as="h2" variant="subtitle">Evolução do estudo</Typography><Typography variant="caption">Minutos registrados nos últimos 7 dias.</Typography></Box>
            <ChartNoAxesColumnIncreasing size={20} aria-hidden="true" />
          </Box>
          <Box as="div" className={styles.chart} role="img" aria-label="Gráfico de minutos de estudo nos últimos sete dias">
            {overview.weekly.map((day) => (
              <Box as="div" key={day.date} className={styles.chartColumn}>
                <Typography variant="caption">{day.minutes > 0 ? `${day.minutes}m` : ''}</Typography>
                <Box as="div" className={styles.barTrack}>
                  <span className={styles.bar} style={{ height: `${day.minutes ? Math.max((day.minutes / maxMinutes) * 100, 8) : 0}%` }} />
                </Box>
                <Typography variant="caption">{day.label}</Typography>
              </Box>
            ))}
          </Box>
          {overview.weekly.every((day) => day.minutes === 0) && <Typography variant="caption">Ainda não há minutos registrados nesta semana.</Typography>}
        </Box>

        <Box as="section" className={styles.section} aria-labelledby="skills-title">
          <Box as="div" className={styles.sectionTitle}>
            <Box as="div"><Typography id="skills-title" as="h2" variant="subtitle">Desempenho por habilidade</Typography><Typography variant="caption">Atividades e avaliações disponíveis no histórico.</Typography></Box>
          </Box>
          <Box as="div" className={styles.skillList}>
            {skills.map((skill) => (
              <Box as="article" key={skill.label} className={styles.skill}>
                <Box as="div" className={styles.skillHeading}>
                  <Typography variant="label">{skill.label}</Typography>
                  <Typography variant="caption">{skill.sessions} {skill.sessions === 1 ? 'atividade' : 'atividades'} · {skill.minutes} min</Typography>
                </Box>
                {skill.accuracy === null
                  ? <Typography variant="caption">Ainda sem avaliação nesta habilidade.</Typography>
                  : <ProgressBar value={skill.accuracy} label={`Acerto em ${skill.label}`} showPercentage size="sm" />}
              </Box>
            ))}
          </Box>
        </Box>

        <Box as="section" className={`${styles.section} ${styles.history}`} aria-labelledby="history-title">
          <Box as="div" className={styles.sectionTitle}><Box as="div"><Typography id="history-title" as="h2" variant="subtitle">Atividade recente</Typography><Typography variant="caption">Suas últimas sessões neste dispositivo.</Typography></Box></Box>
          {overview.recentActivities.length === 0 ? (
            <Typography variant="caption">Nenhuma atividade registrada ainda.</Typography>
          ) : (
            <Box as="ul" className={styles.historyList}>
              {overview.recentActivities.slice(0, 4).map((activity) => (
                <li key={activity.id}>
                  <span className={styles.historyMark} aria-hidden="true" />
                  <span><Typography variant="label">{activity.label}</Typography><Typography variant="caption">{dateLabel(activity.occurredAt)} · {getJapaneseSkillLabel(activity.skill)}</Typography></span>
                </li>
              ))}
            </Box>
          )}
        </Box>

      </Box>
    </Box>
  )
}
