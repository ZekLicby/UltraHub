import { ArrowRight, BookOpen, Headphones, Mic2, PenLine, RotateCcw, Target } from 'lucide-react'
import { useNavigate, useOutletContext } from 'react-router'
import { Box, Button, Callout, ProgressBar, Tag, Typography } from '../../../components'
import { buildJapaneseOverview, getJapaneseSkillLabel, recommendJapaneseStudy } from '../../../modules/japanese/learning/analytics'
import {
  getCompletedJapaneseCourseVocabulary,
  getSavedJapaneseCourseSentenceIds,
  getJapaneseCourseCheckpointRecoveryRecommendations,
  getNextJapaneseCourseStep,
  isJapaneseCourseLevelUnlocked,
  readJapaneseCourseProgress,
  resolveJapaneseCourseCheckpointRecovery,
  writeJapaneseCourseProgress,
} from '../../../modules/japanese/learning/courseProgress'
import { JAPANESE_AVAILABLE_CURRICULA, JAPANESE_COURSE_LEVELS } from '../../../modules/japanese/data/curriculumLevels'
import { JAPANESE_COURSE_LESSONS_BY_ID } from '../../../modules/japanese/data/courseLessons'
import { JAPANESE_KANA_COURSE_LESSONS_BY_ID } from '../../../modules/japanese/data/kanaCourse'
import { createJapaneseStudyPlan, readJapaneseLearningData } from '../../../modules/japanese/learning/progress'
import { readJapanesePreferences } from '../../../modules/japanese/learning/preferences'
import type { JapaneseActivitySkill } from '../../../modules/japanese/learning/types'
import { japanesePaths } from '../../../navigation/pages'
import styles from './JapanesePage.module.css'

const practiceActivityForSkill: Partial<Record<JapaneseActivitySkill, string>> = {
  kana: 'kana',
  listening: 'dictation',
  pronunciation: 'shadowing',
  conversation: 'roleplay',
  writing: 'writing',
}

const formatActivityDate = (value: string): string =>
  new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(value))

function skillSummary(skills: ReturnType<typeof buildJapaneseOverview>['skills'], ids: JapaneseActivitySkill[]) {
  const selected = skills.filter((skill) => ids.includes(skill.skill))
  const sessions = selected.reduce((total, skill) => total + skill.sessions, 0)
  const scored = selected.filter((skill) => skill.accuracy !== null && skill.evaluations > 0)
  const evaluationCount = scored.reduce((total, skill) => total + skill.evaluations, 0)
  const accuracy = evaluationCount
    ? Math.round(scored.reduce((total, skill) => total + (skill.accuracy ?? 0) * skill.evaluations, 0) / evaluationCount)
    : null
  return { sessions, accuracy }
}

export function JapanesePage() {
  const navigate = useNavigate()
  const { user } = useOutletContext<{ user: { name: string } }>()
  const data = readJapaneseLearningData()
  const courseProgress = readJapaneseCourseProgress()
  const nextCourseStep = getNextJapaneseCourseStep(courseProgress)
  const nextCourseKanaLesson = nextCourseStep.kind === 'kana' ? JAPANESE_KANA_COURSE_LESSONS_BY_ID.get(nextCourseStep.id) : undefined
  const nextCourseLesson = nextCourseStep.kind === 'lesson' ? JAPANESE_COURSE_LESSONS_BY_ID.get(nextCourseStep.id) : undefined
  const nextCheckpointUnit = nextCourseStep.kind === 'checkpoint'
    ? JAPANESE_AVAILABLE_CURRICULA.flatMap((curriculum) => curriculum.units).find((unit) => unit.id === nextCourseStep.unitId)
    : undefined
  const currentCourseLevel = nextCourseLesson?.level ?? nextCheckpointUnit?.level ?? (nextCourseKanaLesson ? 'N5' : JAPANESE_AVAILABLE_CURRICULA.at(-1)?.level ?? 'N5')
  const currentCourseStatus = nextCourseStep.kind === 'complete' ? 'concluído' : 'em andamento'
  const plan = createJapaneseStudyPlan(
    data,
    new Date(),
    getCompletedJapaneseCourseVocabulary(courseProgress),
    getSavedJapaneseCourseSentenceIds(courseProgress),
  )
  const overview = buildJapaneseOverview(data)
  const preferences = readJapanesePreferences()
  const checkpointRecovery = getJapaneseCourseCheckpointRecoveryRecommendations(courseProgress)[0] ?? null
  const recommendation = recommendJapaneseStudy(plan, overview, checkpointRecovery)
  const recommendationLabel = recommendation.recovery
    ? 'Retomada sugerida'
    : recommendation.kind === 'review'
      ? 'Revisões SRS'
      : nextCourseKanaLesson && recommendation.kind === 'lesson'
        ? 'Próxima etapa · escrita japonesa'
        : recommendation.kind === 'lesson'
        ? nextCheckpointUnit ? `Checkpoint · ${nextCheckpointUnit.level}` : `Próxima lição · ${nextCourseLesson?.level ?? currentCourseLevel}`
          : 'Próxima prática'
  const recommendationTitle = recommendation.recovery
    ? recommendation.recovery.lessonTitle
    : nextCourseKanaLesson && recommendation.kind === 'lesson'
      ? nextCourseKanaLesson.title
      : recommendation.kind === 'lesson'
        ? nextCheckpointUnit ? `Checkpoint: ${nextCheckpointUnit.title}` : nextCourseLesson?.title ?? recommendation.title
        : recommendation.title
  const recommendationDescription = recommendation.recovery
    ? recommendation.description
    : nextCourseKanaLesson && recommendation.kind === 'lesson'
      ? `${nextCourseKanaLesson.objective} Esta etapa prepara você para ler os exemplos das próximas lições.`
      : recommendation.kind === 'lesson'
        ? nextCheckpointUnit ? 'Três perguntas formativas com sugestão de retomada' : nextCourseLesson?.objective ?? `Continue a trilha estruturada ${currentCourseLevel}`
        : recommendation.description
  const goalProgress = Math.min(overview.minutesToday / preferences.dailyGoalMinutes, 1) * 100
  const dueItems = plan.dueCount
  const reviewStatus = dueItems === 0 ? 'Em dia' : `${dueItems} ${dueItems === 1 ? 'pendente' : 'pendentes'}`
  const name = user?.name?.trim() || 'estudante'
  const now = new Date()
  const date = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(now)
  const greeting = now.getHours() < 12 ? 'Bom dia' : now.getHours() < 18 ? 'Boa tarde' : 'Boa noite'
  const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toLocaleUpperCase('pt-BR')
  const remainingGoal = Math.max(0, preferences.dailyGoalMinutes - overview.minutesToday)

  const continueStudying = () => {
    if (recommendation.kind === 'review') {
      navigate(japanesePaths.review)
      return
    }
    if (recommendation.recovery) {
      const nextProgress = resolveJapaneseCourseCheckpointRecovery(courseProgress, recommendation.recovery)
      writeJapaneseCourseProgress(nextProgress)
      navigate(`${japanesePaths.lesson}?lesson=${encodeURIComponent(recommendation.recovery.lessonId)}`)
      return
    }
    if (recommendation.kind === 'lesson' || recommendation.skill === 'reading' || recommendation.skill === 'grammar') {
      if (nextCourseStep.kind === 'checkpoint') {
        navigate(`${japanesePaths.checkpointForLevel(nextCheckpointUnit?.level ?? currentCourseLevel)}?unit=${encodeURIComponent(nextCourseStep.unitId)}`)
      } else if (nextCourseStep.kind === 'kana') {
        navigate(`${japanesePaths.kanaCourse}&lesson=${encodeURIComponent(nextCourseStep.id)}`)
      } else if (nextCourseStep.kind === 'lesson') {
        navigate(`${japanesePaths.lesson}?lesson=${encodeURIComponent(nextCourseStep.id)}`)
      } else {
        navigate(japanesePaths.courseForLevel(currentCourseLevel))
      }
      return
    }
    if (recommendation.skill === 'vocabulary') {
      navigate(japanesePaths.wordsHome)
      return
    }
    const activity = recommendation.skill ? practiceActivityForSkill[recommendation.skill] : 'kana'
    navigate(`${japanesePaths.practice}?activity=${activity ?? 'kana'}`)
  }

  const skills = [
    { label: 'Escuta', ids: ['listening'] as JapaneseActivitySkill[] },
    { label: 'Leitura', ids: ['reading', 'grammar'] as JapaneseActivitySkill[] },
    { label: 'Fala', ids: ['pronunciation', 'conversation'] as JapaneseActivitySkill[] },
    { label: 'Escrita', ids: ['writing'] as JapaneseActivitySkill[] },
  ].map((skill) => ({ ...skill, ...skillSummary(overview.skills, skill.ids) }))

  return (
    <Box as="div" className={styles.page}>
      <Box as="header" className={styles.heading}>
        <Box as="div" className={styles.headingTitle}>
          <Typography as="h1" variant="display" size="2xl">Visão geral</Typography>
        </Box>
        <Box as="div" className={styles.headingMeta}>
          <Typography variant="caption">{date}</Typography>
          <span className={styles.initials} aria-label={`Perfil de ${name}`}>{initials}</span>
        </Box>
      </Box>

      <Box as="section" className={styles.hero} aria-labelledby="welcome-title">
        <Box as="div" className={styles.heroCopy}>
          <Typography id="welcome-title" as="h2" variant="title" size="2xl">{greeting}, {name}</Typography>
          <Typography variant="caption">{currentCourseLevel} {currentCourseStatus} · {overview.streakDays} {overview.streakDays === 1 ? 'dia' : 'dias'} de sequência</Typography>
          <Typography variant="caption" className={styles.goalEncouragement}>
            {remainingGoal ? `Mais ${remainingGoal} min de estudo para cumprir sua meta diária.` : 'Meta diária concluída. Continue no seu ritmo.'}
          </Typography>
          <Tag size="sm" color={recommendation.kind === 'review' || recommendation.recovery ? 'orange' : 'blue'}>{recommendationLabel}</Tag>
          <Typography as="h3" variant="subtitle">{recommendationTitle}</Typography>
          <Typography variant="caption">{recommendationDescription}</Typography>
        </Box>
        <Box as="div" className={styles.goal} aria-label="Meta diária">
          <Box as="div" className={styles.goalHeading}>
            <Typography variant="label">Meta diária</Typography>
            <Typography variant="label">{overview.minutesToday} / {preferences.dailyGoalMinutes} min</Typography>
          </Box>
          <ProgressBar className={styles.goalProgress} value={goalProgress} label="Progresso da meta diária" color="blue" size="sm" />
          <Button size="md" endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={continueStudying}>Continuar estudando</Button>
        </Box>
      </Box>

      <Box as="div" className={styles.mobileSummary} aria-label="Resumo de hoje">
        <Box as="div" className={styles.mobileMetric}>
          <Target size={18} aria-hidden="true" />
          <span><Typography variant="caption">Meta diária</Typography><Typography variant="label">{overview.minutesToday}/{preferences.dailyGoalMinutes} min</Typography></span>
        </Box>
        <Button variant="ghost" className={styles.mobileMetric} onClick={() => navigate(japanesePaths.review)}>
          <RotateCcw size={18} aria-hidden="true" />
          <span><Typography variant="caption">Revisões</Typography><Typography variant="label">{reviewStatus}</Typography></span>
          <ArrowRight size={16} aria-hidden="true" />
        </Button>
      </Box>

      <Box as="div" className={styles.mobileNext}>
        <Box as="div" className={styles.mobileNextHeading}>
          <Tag size="sm" color={recommendation.kind === 'review' || recommendation.recovery ? 'orange' : 'blue'}>{recommendationLabel}</Tag>
          <Typography variant="caption">{overview.streakDays} {overview.streakDays === 1 ? 'dia' : 'dias'} de sequência</Typography>
        </Box>
        <Typography as="h2" variant="subtitle">{recommendationTitle}</Typography>
        <Typography variant="caption">{recommendationDescription}</Typography>
        <Button fullWidth endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={continueStudying}>Continuar estudando</Button>
      </Box>

      <Box as="div" className={styles.studyGrid}>
        <Box as="section" className={`${styles.section} ${styles.course}`} aria-labelledby="jlpt-title">
          <Box as="div" className={styles.sectionHeading}>
            <Box as="div"><Typography id="jlpt-title" as="h2" variant="subtitle">Trilha JLPT</Typography><Typography variant="caption">Conteúdo estruturado por nível.</Typography></Box>
            <Tag size="sm" color={nextCourseStep.kind === 'complete' ? 'green' : 'blue'}>{currentCourseLevel} {currentCourseStatus}</Tag>
          </Box>
          <Box as="ol" className={styles.jlptTrack}>
            {JAPANESE_COURSE_LEVELS.map(({ level, title, status }, index) => {
              const isActive = currentCourseLevel === level
              let displayStatus = 'Planejado'
              if (status === 'available') {
                if (isActive) displayStatus = nextCourseStep.kind === 'complete' ? 'Concluído' : 'Em andamento'
                else if (!isJapaneseCourseLevelUnlocked(level, courseProgress)) displayStatus = `Após o ${JAPANESE_COURSE_LEVELS[index - 1].level}`
                else if (getNextJapaneseCourseStep(courseProgress, level).kind === 'complete') displayStatus = 'Concluído'
                else displayStatus = 'Disponível'
              }
              return (
                <li key={level} data-active={isActive || undefined}>
                  {status === 'available' ? (
                    <button type="button" onClick={() => navigate(japanesePaths.courseForLevel(level))} aria-label={`Abrir a trilha JLPT ${level}`} aria-describedby={`level-status-${level}`}>
                      <span className={styles.levelCode}>{level}</span><span className={styles.levelLabel}>{title}</span><span id={`level-status-${level}`} className={styles.levelStatus}>{displayStatus}</span>
                    </button>
                  ) : (
                    <div aria-label={`${level}, planejado`}>
                      <span className={styles.levelCode}>{level}</span><span className={styles.levelLabel}>{title}</span><span className={styles.levelStatus}>{displayStatus}</span>
                    </div>
                  )}
                </li>
              )
            })}
          </Box>
        </Box>

        <Box as="section" className={`${styles.section} ${styles.reviews}`} aria-labelledby="reviews-title">
          <Box as="div" className={styles.sectionHeading}>
            <Box as="div"><Typography id="reviews-title" as="h2" variant="subtitle">Revisões de hoje</Typography><Typography variant="caption">Recupere o que você aprendeu no momento certo.</Typography></Box>
            <Tag size="sm" color={dueItems ? 'orange' : 'gray'}>{reviewStatus}</Tag>
          </Box>
          <Box as="div" className={styles.reviewSummary}>
            <Typography as="p" size="2xl" color="blue-solid" className={styles.reviewCount} weight="bold">{dueItems}</Typography>
            <Box as="div">
              <Typography variant="label">{dueItems === 1 ? 'item aguardando revisão' : 'itens aguardando revisão'}</Typography>
              <Typography variant="caption">{dueItems ? 'Revisão agendada para hoje' : 'Nenhuma revisão vencida agora'}</Typography>
            </Box>
          </Box>
          <Button variant={dueItems ? 'solid' : 'outline'} onClick={() => navigate(japanesePaths.review)}>
            {dueItems ? 'Revisar agora' : plan.items.length ? 'Aprender novos itens' : 'Ver sessão de estudo'}
          </Button>
          <Typography variant="caption" color="text-subtle">Agendamento SRS inspirado em FSRS.</Typography>
        </Box>
      </Box>

      <Box as="div" className={styles.progressGrid}>
        <Box as="section" className={styles.section} aria-labelledby="skills-title">
          <Box as="div" className={styles.sectionHeading}>
            <Box as="div"><Typography id="skills-title" as="h2" variant="subtitle">Equilíbrio de habilidades</Typography><Typography variant="caption">Acompanhe a prática e a recordação por habilidade.</Typography></Box>
            <Button variant="ghost" size="sm" onClick={() => navigate(japanesePaths.statistics)}>Estatísticas</Button>
          </Box>
          <Box as="div" className={styles.skillList}>
            {skills.map((skill) => (
                <Box as="div" key={skill.label} className={styles.skillRow} aria-label={`${skill.label}: ${skill.sessions} atividades registradas`}>
                  <Typography variant="caption">{skill.label}</Typography>
                  <div
                    className={styles.skillTrack}
                    role="progressbar"
                    aria-label={`Recordação em ${skill.label}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={skill.accuracy ?? 0}
                    aria-valuetext={skill.accuracy === null ? 'Sem avaliações' : `${skill.accuracy}%`}
                  >
                    <span style={{ width: `${skill.accuracy ?? 0}%` }} />
                  </div>
                  <Typography variant="caption" color={skill.accuracy === null ? 'text-subtle' : 'text-muted'}>
                    {skill.accuracy === null ? '—' : `${skill.accuracy}%`}
                  </Typography>
                </Box>
            ))}
          </Box>
        </Box>

        <Box as="section" className={styles.section} aria-labelledby="parallel-title">
          <Box as="div" className={styles.sectionHeading}>
            <Box as="div"><Typography id="parallel-title" as="h2" variant="subtitle">Prática paralela</Typography><Typography variant="caption">Comunicação, pronúncia e produção escrita.</Typography></Box>
            <Button variant="ghost" size="sm" onClick={() => navigate(japanesePaths.practice)}>Ver trilha</Button>
          </Box>
          <Box as="nav" className={styles.parallelList} aria-label="Práticas de comunicação">
            <button type="button" onClick={() => navigate(`${japanesePaths.practice}?activity=roleplay`)}>
              <span className={styles.parallelIcon}><BookOpen size={18} aria-hidden="true" /></span><span><Typography variant="label">Conversação</Typography><Typography variant="caption">Roleplay guiado · pedir um café</Typography></span><ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => navigate(`${japanesePaths.practice}?activity=shadowing`)}>
              <span className={styles.parallelIcon}><Mic2 size={18} aria-hidden="true" /></span><span><Typography variant="label">Pronúncia</Typography><Typography variant="caption">Grave e compare · ritmo e entonação</Typography></span><ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => navigate(`${japanesePaths.practice}?activity=writing`)}>
              <span className={styles.parallelIcon}><PenLine size={18} aria-hidden="true" /></span><span><Typography variant="label">Escrita</Typography><Typography variant="caption">Ditado + prática de frases</Typography></span><ArrowRight size={16} aria-hidden="true" />
            </button>
          </Box>
          <Button className={styles.mobileListening} variant="outline" startIcon={<Headphones size={16} aria-hidden="true" />} onClick={() => navigate(`${japanesePaths.practice}?activity=dictation`)}>Escuta e ditado</Button>
        </Box>
      </Box>

      <Box as="section" className={`${styles.section} ${styles.recent}`} aria-labelledby="recent-title">
        <Box as="div" className={styles.sectionHeading}>
          <Box as="div"><Typography id="recent-title" as="h2" variant="subtitle">Atividade recente</Typography><Typography variant="caption">Práticas registradas neste dispositivo.</Typography></Box>
          <Button className={styles.historyLink} variant="ghost" size="sm" onClick={() => navigate(japanesePaths.statistics)}>Ver histórico</Button>
        </Box>
        {overview.recentActivities.length === 0 ? (
          <Box as="div" className={styles.emptyState}>
            <Typography variant="body">Sua atividade aparecerá aqui depois da primeira sessão.</Typography>
            <Button variant="outline" size="sm" onClick={() => navigate(japanesePaths.courseForLevel(currentCourseLevel))}>Abrir trilha {currentCourseLevel}</Button>
          </Box>
        ) : (
          <Box as="ul" className={styles.recentList}>
              {overview.recentActivities.slice(0, 3).map((activity) => (
              <li key={activity.id}><span className={styles.activityDot} aria-hidden="true" /><span className={styles.activityCopy}><Typography variant="label">{activity.label}</Typography><Typography variant="caption">{formatActivityDate(activity.occurredAt)} · {getJapaneseSkillLabel(activity.skill)}</Typography></span></li>
            ))}
          </Box>
        )}
      </Box>

      {overview.recurringErrors.length > 0 && (
        <Callout tone="info" title="Itens que merecem mais uma tentativa">
          Revise {overview.recurringErrors.map((error) => `${error.label} (marcou “De novo” ${error.count} vezes)`).join(', ')}. Eles já foram priorizados pelo SRS.
        </Callout>
      )}
    </Box>
  )
}
