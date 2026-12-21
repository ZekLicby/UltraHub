import { ArrowLeft, ArrowRight, Check, LockKeyhole } from 'lucide-react'
import { useNavigate, useParams } from 'react-router'
import { Box, Button, Callout, ProgressBar, Tag, Typography } from '../../../components'
import { JAPANESE_COURSE_LEVELS, getJapaneseCourseLevel } from '../../../modules/japanese/data/curriculumLevels'
import { JAPANESE_COURSE_LESSONS } from '../../../modules/japanese/data/courseLessons'
import { JAPANESE_KANA_COURSE_LESSONS } from '../../../modules/japanese/data/kanaCourse'
import {
  getJapaneseCourseUnitProgress,
  getNextJapaneseCourseStep,
  isJapaneseCourseLevelUnlocked,
  isJapaneseKanaCourseLessonUnlocked,
  isJapaneseCourseLessonUnlocked,
  readJapaneseCourseProgress,
} from '../../../modules/japanese/learning/courseProgress'
import { japanesePaths } from '../../../navigation/pages'
import styles from './CoursePage.module.css'

export function CoursePage() {
  const navigate = useNavigate()
  const { level: routeLevel = 'n5' } = useParams()
  const levelDefinition = getJapaneseCourseLevel(routeLevel.toUpperCase())
  const curriculum = levelDefinition?.curriculum ?? null
  const level = levelDefinition?.level ?? 'N5'
  const progress = readJapaneseCourseProgress()
  const levelLessons = JAPANESE_COURSE_LESSONS.filter((lesson) => lesson.level === level)
  const levelUnitIds = new Set(curriculum?.units.map((unit) => unit.id) ?? [])
  const levelKanaLessons = JAPANESE_KANA_COURSE_LESSONS.filter((lesson) => levelUnitIds.has(lesson.unitId))
  const completed = new Set(progress.completedLessonIds)
  const nextStep = getNextJapaneseCourseStep(progress, level)
  const completedLessons = levelLessons.filter((lesson) => completed.has(lesson.id)).length
  const completedKana = levelKanaLessons.filter((lesson) => progress.completedKanaLessonIds.includes(lesson.id)).length
  const completedCheckpoints = curriculum?.units.filter((unit) => progress.checkpointAttempts[unit.id]?.length).length ?? 0
  const totalSteps = levelLessons.length + levelKanaLessons.length + (curriculum?.units.length ?? 0)
  const completedSteps = completedLessons + completedKana + completedCheckpoints
  const lessonById = new Map(levelLessons.map((lesson) => [lesson.id, lesson] as const))
  const kanaLessonById = new Map(levelKanaLessons.map((lesson) => [lesson.id, lesson] as const))
  const nextLesson = nextStep.kind === 'lesson' ? lessonById.get(nextStep.id) : undefined
  const nextKanaLesson = nextStep.kind === 'kana' ? kanaLessonById.get(nextStep.id) : undefined
  const nextCheckpointUnit = nextStep.kind === 'checkpoint'
    ? curriculum?.units.find((unit) => unit.id === nextStep.unitId)
    : undefined
  const isLevelUnlocked = levelDefinition?.status === 'available' && isJapaneseCourseLevelUnlocked(level, progress)
  const selectedLevelIndex = JAPANESE_COURSE_LEVELS.findIndex((definition) => definition.level === level)
  const nextAvailableLevel = JAPANESE_COURSE_LEVELS
    .slice(selectedLevelIndex + 1)
    .find((definition) => definition.status === 'available' && definition.curriculum)

  const openLesson = (lessonId: string) => {
    navigate(`${japanesePaths.lesson}?lesson=${encodeURIComponent(lessonId)}`)
  }

  const openKanaLesson = (lessonId: string) => {
    navigate(`${japanesePaths.kanaCourse}&lesson=${encodeURIComponent(lessonId)}`)
  }

  const openCheckpoint = (unitId: string) => {
    navigate(`${japanesePaths.checkpointForLevel(level)}?unit=${encodeURIComponent(unitId)}`)
  }

  return (
    <Box as="div" className={styles.page}>
      <Box as="div" className={styles.breadcrumb}>
        <Button variant="ghost" color="gray" size="sm" startIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={() => navigate('/languages/japanese')}>
          Voltar ao japonês
        </Button>
      </Box>

      <Box as="nav" className={styles.levelSwitcher} aria-label="Níveis do curso de japonês">
        {JAPANESE_COURSE_LEVELS.map((definition) => (
          <Button
            key={definition.level}
            size="sm"
            variant={definition.level === level ? 'solid' : 'outline'}
            color={definition.level === level ? 'blue' : 'gray'}
            disabled={definition.status === 'planned'}
            aria-current={definition.level === level ? 'page' : undefined}
            onClick={() => navigate(japanesePaths.courseForLevel(definition.level))}
          >
            {definition.level} · {definition.title}
          </Button>
        ))}
      </Box>

      {!levelDefinition ? (
        <Callout tone="danger" title="Nível não encontrado">
          Escolha um nível disponível na navegação acima.
        </Callout>
      ) : !curriculum ? (
        <Callout tone="info" title={`${levelDefinition.level} está planejado`}>
          O currículo deste nível ainda está sendo preparado. O mapa só o apresentará como estudável quando houver lições e checkpoints disponíveis.
        </Callout>
      ) : (
        <>
          <Box as="header" className={styles.heading}>
            <Box as="div">
              <Tag size="sm" color="blue">JLPT {curriculum.level} · {curriculum.title}</Tag>
              <Typography as="h1" variant="display" size="2xl">Sua trilha de japonês</Typography>
              <Typography variant="body">Aprenda em etapas: entenda, pratique, recupere e use o japonês.</Typography>
            </Box>
            <Box as="div" className={styles.overview}>
              <Typography variant="label">Progresso da trilha {curriculum.level}</Typography>
              <Typography variant="caption">{completedSteps} de {totalSteps} etapas concluídas</Typography>
              <ProgressBar value={completedSteps} max={Math.max(totalSteps, 1)} label={`Etapas da trilha ${curriculum.level} concluídas`} color="blue" size="sm" />
              <Typography variant="caption">Lições e checkpoints registram estudo. Retenção é acompanhada nas revisões.</Typography>
            </Box>
          </Box>

          {!isLevelUnlocked ? (
            <Box as="section" className={styles.nextLesson}>
              <Box as="div">
                <Tag size="sm" color="gray">Pré-requisito</Tag>
                <Typography as="h2" variant="subtitle">Conclua o percurso N5 para liberar o N4</Typography>
                <Typography variant="caption">Seu progresso atual permanece salvo. Você pode rever o percurso N5 enquanto conclui as unidades e checkpoints.</Typography>
              </Box>
              <Button endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={() => navigate(japanesePaths.course)}>
                Abrir trilha N5
              </Button>
            </Box>
          ) : nextKanaLesson ? (
            <Box as="section" className={styles.nextLesson} aria-labelledby="next-kana-title">
              <Box as="div">
                <Tag size="sm" color="blue">Próxima etapa · escrita japonesa</Tag>
                <Typography id="next-kana-title" as="h2" variant="subtitle">{nextKanaLesson.title}</Typography>
                <Typography variant="caption">{nextKanaLesson.objective} Você aprenderá o kana antes de usar essa escrita nas próximas lições.</Typography>
              </Box>
              <Button endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={() => openKanaLesson(nextKanaLesson.id)}>
                Continuar kana
              </Button>
            </Box>
          ) : nextLesson ? (
            <Box as="section" className={styles.nextLesson} aria-labelledby="next-lesson-title">
              <Box as="div">
                <Tag size="sm" color="blue">Próxima etapa · Lição {nextLesson.order} de {levelLessons.length}</Tag>
                <Typography id="next-lesson-title" as="h2" variant="subtitle">{nextLesson.title}</Typography>
                <Typography variant="caption">{nextLesson.objective}</Typography>
              </Box>
              <Button endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={() => openLesson(nextLesson.id)}>
                Continuar estudando
              </Button>
            </Box>
          ) : nextCheckpointUnit ? (
            <Box as="section" className={styles.nextLesson} aria-labelledby="next-checkpoint-title">
              <Box as="div">
                <Tag size="sm" color="blue">Próxima etapa · Checkpoint da unidade {nextCheckpointUnit.order}</Tag>
                <Typography id="next-checkpoint-title" as="h2" variant="subtitle">Recupere os conteúdos de {nextCheckpointUnit.title}</Typography>
                <Typography variant="caption">Responda sobre compreensão, vocabulário e gramática. As respostas indicam qual lição retomar.</Typography>
              </Box>
              <Button endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={() => openCheckpoint(nextCheckpointUnit.id)}>
                Fazer checkpoint
              </Button>
            </Box>
          ) : nextStep.kind === 'complete' ? (
            <Callout tone="success" title={`Você concluiu as etapas do ${curriculum.level}`}>
              <Typography variant="body">
                {nextAvailableLevel
                  ? `Continue o percurso no ${nextAvailableLevel.level} quando quiser avançar.`
                  : 'Continue com as revisões SRS e pratique conversação, escuta e escrita na trilha paralela.'}
              </Typography>
              {nextAvailableLevel && (
                <Button size="sm" endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={() => navigate(japanesePaths.courseForLevel(nextAvailableLevel.level))}>
                  Abrir trilha {nextAvailableLevel.level}
                </Button>
              )}
            </Callout>
          ) : null}

          <Box as="div" className={styles.courseIntro}>
            <Typography variant="label">Sobre este percurso</Typography>
            <Typography variant="caption">{curriculum.description} {curriculum.alignmentNote}</Typography>
          </Box>

          <Box as="div" className={styles.units}>
            {curriculum.units.map((unit) => {
              const unitProgress = getJapaneseCourseUnitProgress(unit.id, progress)
              const unitUnlocked = isLevelUnlocked && unit.prerequisites.every((prerequisite) =>
                getJapaneseCourseUnitProgress(prerequisite, progress).isComplete,
              )
              const isCurrent = unitUnlocked && !unitProgress.isComplete
              const lessonContentComplete = unitProgress.completed === unitProgress.total

              return (
                <Box as="section" key={unit.id} className={styles.unit} aria-labelledby={`${unit.id}-title`} data-current={isCurrent || undefined}>
                  <Box as="div" className={styles.unitHeading}>
                    <Box as="div" className={styles.unitTitle}>
                      <span className={styles.unitNumber}>{String(unit.order).padStart(2, '0')}</span>
                      <Box as="div">
                        <Typography id={`${unit.id}-title`} as="h2" variant="subtitle">{unit.title}</Typography>
                        <Typography variant="caption">{unit.theme} · {unitProgress.completed} de {unitProgress.total} etapas</Typography>
                      </Box>
                    </Box>
                    <Tag size="sm" color={unitProgress.isComplete ? 'green' : unitUnlocked ? 'blue' : 'gray'}>
                      {unitProgress.isComplete ? 'Concluída' : unitUnlocked && lessonContentComplete ? 'Checkpoint pendente' : unitUnlocked ? 'Em andamento' : 'Bloqueada'}
                    </Tag>
                  </Box>
                  <Typography variant="body">{unit.summary}</Typography>
                  <Box as="ul" className={styles.objectives}>
                    {unit.canDo.map((objective) => <li key={objective}>{objective}</li>)}
                  </Box>
                  {unit.kanaLessonIds.length > 0 && (
                    <Box as="div" className={styles.lessonList} aria-label={`Etapas de kana da unidade ${unit.order}`}>
                      {unit.kanaLessonIds.map((kanaLessonId) => {
                        const kanaLesson = kanaLessonById.get(kanaLessonId)
                        if (!kanaLesson) return null
                        const isComplete = progress.completedKanaLessonIds.includes(kanaLessonId)
                        const isUnlocked = isJapaneseKanaCourseLessonUnlocked(kanaLessonId, progress)
                        return (
                          <Box as="div" key={kanaLessonId} className={styles.lessonRow}>
                            <Box as="div" className={styles.lessonCopy}>
                              <Typography variant="label">Escrita · {kanaLesson.title}</Typography>
                              <Typography variant="caption">{kanaLesson.objective}</Typography>
                            </Box>
                            {isComplete ? (
                              <Button size="sm" variant="ghost" color="green" startIcon={<Check size={14} aria-hidden="true" />} onClick={() => openKanaLesson(kanaLessonId)}>
                                Rever etapa
                              </Button>
                            ) : (
                              <Button size="sm" variant={isUnlocked ? 'outline' : 'ghost'} color={isUnlocked ? 'blue' : 'gray'} disabled={!isUnlocked} startIcon={!isUnlocked ? <LockKeyhole size={14} aria-hidden="true" /> : undefined} onClick={() => openKanaLesson(kanaLessonId)}>
                                {isUnlocked ? 'Aprender kana' : 'Bloqueada'}
                              </Button>
                            )}
                          </Box>
                        )
                      })}
                    </Box>
                  )}
                  <Box as="div" className={styles.lessonList}>
                    {unit.lessonIds.map((lessonId) => {
                      const courseLesson = lessonById.get(lessonId)
                      if (!courseLesson) return null
                      const isComplete = completed.has(lessonId)
                      const isUnlocked = isJapaneseCourseLessonUnlocked(lessonId, progress)
                      return (
                        <Box as="div" key={lessonId} className={styles.lessonRow}>
                          <Box as="div" className={styles.lessonCopy}>
                            <Typography variant="label">{courseLesson.order}. {courseLesson.title}</Typography>
                            <Typography variant="caption">{courseLesson.objective}</Typography>
                          </Box>
                          {isComplete ? (
                            <Button size="sm" variant="ghost" color="green" startIcon={<Check size={14} aria-hidden="true" />} onClick={() => openLesson(lessonId)}>
                              Rever lição
                            </Button>
                          ) : (
                            <Button size="sm" variant={isUnlocked ? 'outline' : 'ghost'} color={isUnlocked ? 'blue' : 'gray'} disabled={!isUnlocked} startIcon={!isUnlocked ? <LockKeyhole size={14} aria-hidden="true" /> : undefined} onClick={() => openLesson(lessonId)}>
                              {isUnlocked ? 'Abrir lição' : 'Bloqueada'}
                            </Button>
                          )}
                        </Box>
                      )
                    })}
                  </Box>
                  {unitUnlocked && lessonContentComplete && (
                    <Box as="div" className={styles.checkpointRow}>
                      <Box as="div">
                        <Typography variant="label">Checkpoint formativo da unidade</Typography>
                        <Typography variant="caption">
                          {unitProgress.latestCheckpoint
                            ? `Última tentativa: ${unitProgress.latestCheckpoint.answers.filter((answer) => answer.correct).length}/${unitProgress.latestCheckpoint.answers.length} corretas. Você pode refazer para atualizar as sugestões.`
                            : 'Responda a três perguntas de compreensão, vocabulário e gramática para liberar a próxima unidade.'}
                        </Typography>
                      </Box>
                      <Button size="sm" variant={unitProgress.checkpointComplete ? 'outline' : 'solid'} color="blue" onClick={() => openCheckpoint(unit.id)}>
                        {unitProgress.checkpointComplete ? 'Refazer checkpoint' : 'Fazer checkpoint'}
                      </Button>
                    </Box>
                  )}
                </Box>
              )
            })}
          </Box>
        </>
      )}
    </Box>
  )
}
