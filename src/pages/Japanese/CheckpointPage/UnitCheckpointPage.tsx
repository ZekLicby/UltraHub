import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react'
import { useNavigate, useSearchParams } from 'react-router'
import { Box, Button, Callout, ProgressBar, Tag, Typography } from '../../../components'
import { JAPANESE_AVAILABLE_CURRICULA, getJapaneseCurriculum } from '../../../modules/japanese/data/curriculumLevels'
import {
  JAPANESE_CHECKPOINT_SKILL_LABELS,
  JAPANESE_UNIT_CHECKPOINTS_BY_ID,
  type JapaneseCheckpointSkill,
} from '../../../modules/japanese/data/unitCheckpoints'
import {
  completeJapaneseCourseCheckpoint,
  getJapaneseCourseCheckpointRecoveryRecommendations,
  getLatestJapaneseCourseCheckpointAttempt,
  getNextJapaneseCourseStep,
  isJapaneseCourseCheckpointUnlocked,
  readJapaneseCourseProgress,
  resolveJapaneseCourseCheckpointRecovery,
  writeJapaneseCourseProgress,
  type JapaneseCourseCheckpointAnswer,
  type JapaneseCourseProgress,
} from '../../../modules/japanese/learning/courseProgress'
import { appendLearningActivity, createActivityEvent } from '../../../modules/japanese/learning/analytics'
import { readJapaneseLearningData, writeJapaneseLearningData } from '../../../modules/japanese/learning/progress'
import type { JapaneseActivitySkill } from '../../../modules/japanese/learning/types'
import { japanesePaths } from '../../../navigation/pages'
import styles from './UnitCheckpointPage.module.css'

const ANALYTICS_SKILL: Record<JapaneseCheckpointSkill, JapaneseActivitySkill> = {
  comprehension: 'reading',
  vocabulary: 'vocabulary',
  grammar: 'grammar',
}

export function UnitCheckpointPage() {
  const [searchParams] = useSearchParams()
  const unitId = searchParams.get('unit') ?? ''

  return <UnitCheckpointSession key={unitId} unitId={unitId} />
}

function UnitCheckpointSession({ unitId }: { unitId: string }) {
  const navigate = useNavigate()
  const checkpoint = JAPANESE_UNIT_CHECKPOINTS_BY_ID.get(unitId)
  const unit = JAPANESE_AVAILABLE_CURRICULA.flatMap((curriculum) => curriculum.units).find((candidate) => candidate.id === unitId)
  const curriculum = unit ? getJapaneseCurriculum(unit.level) : null
  const [progress, setProgress] = useState<JapaneseCourseProgress>(readJapaneseCourseProgress)
  const [selected, setSelected] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [storageWarning, setStorageWarning] = useState(false)
  const startedAt = useRef(0)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  const isUnlocked = unit ? isJapaneseCourseCheckpointUnlocked(unit.id, progress) : false
  const latestAttempt = unit ? getLatestJapaneseCourseCheckpointAttempt(unit.id, progress) : null
  const resultAnswers = submitted ? latestAttempt?.answers ?? [] : []
  const resultByQuestion = new Map(resultAnswers.map((answer) => [answer.questionId, answer] as const))
  const correctCount = resultAnswers.filter((answer) => answer.correct).length
  const wrongAnswers = resultAnswers.filter((answer) => !answer.correct)
  const recoveryRecommendations = getJapaneseCourseCheckpointRecoveryRecommendations(progress, unit?.id)
  const allQuestionsAnswered = Boolean(checkpoint?.questions.every((question) => selected[question.id]))

  const goToNextStep = (nextProgress: JapaneseCourseProgress) => {
    const nextStep = getNextJapaneseCourseStep(nextProgress)
    if (nextStep.kind === 'kana') {
      navigate(`${japanesePaths.kanaCourse}&lesson=${encodeURIComponent(nextStep.id)}`)
    } else if (nextStep.kind === 'lesson') {
      navigate(`${japanesePaths.lesson}?lesson=${encodeURIComponent(nextStep.id)}`)
    } else if (nextStep.kind === 'checkpoint') {
      const nextUnit = JAPANESE_AVAILABLE_CURRICULA.flatMap((current) => current.units).find((candidate) => candidate.id === nextStep.unitId)
      navigate(`${japanesePaths.checkpointForLevel(nextUnit?.level ?? 'N5')}?unit=${encodeURIComponent(nextStep.unitId)}`)
    } else {
      navigate(japanesePaths.courseForLevel(JAPANESE_AVAILABLE_CURRICULA.at(-1)?.level ?? 'N5'))
    }
  }

  const submitCheckpoint = () => {
    if (!unit || !checkpoint || !allQuestionsAnswered || submitted) return

    const now = new Date()
    const answers: JapaneseCourseCheckpointAnswer[] = checkpoint.questions.map((question) => ({
      questionId: question.id,
      skill: question.skill,
      selectedOptionId: selected[question.id],
      correct: selected[question.id] === question.answer,
      lessonId: question.lessonId,
    }))
    const nextProgress = completeJapaneseCourseCheckpoint(progress, unit.id, answers, now)
    setProgress(nextProgress)
    setSubmitted(true)
    if (!writeJapaneseCourseProgress(nextProgress)) setStorageWarning(true)

    const durationPerQuestion = Math.floor((now.getTime() - startedAt.current) / answers.length / 1000)
    const learningData = answers.reduce((data, answer) => appendLearningActivity(
      data,
      createActivityEvent({
        skill: ANALYTICS_SKILL[answer.skill],
        kind: 'lesson',
        label: `Checkpoint ${unit.level} · ${unit.title} · ${JAPANESE_CHECKPOINT_SKILL_LABELS[answer.skill]}`,
        durationSeconds: durationPerQuestion,
        correct: answer.correct,
      }, now),
    ), readJapaneseLearningData())
    if (!writeJapaneseLearningData(learningData)) setStorageWarning(true)
  }

  const continueCourse = () => {
    if (!submitted) return
    if (!writeJapaneseCourseProgress(progress)) {
      setStorageWarning(true)
      return
    }
    goToNextStep(progress)
  }

  const openRecoveryLesson = (recovery: (typeof recoveryRecommendations)[number]) => {
    const nextProgress = resolveJapaneseCourseCheckpointRecovery(progress, recovery)
    setProgress(nextProgress)
    if (!writeJapaneseCourseProgress(nextProgress)) setStorageWarning(true)
    navigate(`${japanesePaths.lesson}?lesson=${encodeURIComponent(recovery.lessonId)}`)
  }

  if (!unit || !checkpoint) {
    return (
      <Box as="div" className={styles.page}>
        <Callout tone="danger" title="Checkpoint não encontrado">Volte ao mapa do curso para abrir um checkpoint disponível.</Callout>
        <Button variant="outline" startIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={() => navigate(japanesePaths.course)}>Voltar à trilha N5</Button>
      </Box>
    )
  }

  if (!isUnlocked) {
    return (
      <Box as="div" className={styles.page}>
        <Callout tone="info" title="Conclua as etapas da unidade primeiro">
          O checkpoint reúne os assuntos das {unit.kanaLessonIds.length + unit.lessonIds.length} etapas desta unidade, incluindo a prática de escrita. Você pode abri-lo depois de concluir todas elas.
        </Callout>
        <Button variant="outline" startIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={() => navigate(japanesePaths.courseForLevel(unit.level))}>Voltar à trilha {unit.level}</Button>
      </Box>
    )
  }

  return (
    <Box as="div" className={styles.page}>
      <Box as="div" className={styles.breadcrumb}>
        <Button variant="ghost" color="gray" size="sm" startIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={() => navigate(japanesePaths.courseForLevel(unit.level))}>Trilha {unit.level}</Button>
        <span>·</span>
        <Typography variant="caption">Unidade {unit.order} de {curriculum?.units.length ?? unit.order}</Typography>
      </Box>

      <Box as="header" className={styles.heading}>
        <Box as="div" className={styles.headingCopy}>
          <Tag size="sm" color="blue">Checkpoint formativo · {unit.level} · Unidade {unit.order}</Tag>
          <Typography as="h1" variant="display" size="2xl">{unit.title}</Typography>
          <Typography variant="body">Recupere o que estudou sem consultar as lições. O resultado indica o que vale a pena revisar.</Typography>
        </Box>
        <Box as="div" className={styles.overview}>
          <Typography variant="label">3 perguntas rápidas</Typography>
          <Typography variant="caption">Compreensão · vocabulário · gramática</Typography>
          <ProgressBar value={submitted ? checkpoint.questions.length : Object.keys(selected).length} max={checkpoint.questions.length} label="Perguntas respondidas" color="blue" size="sm" />
        </Box>
      </Box>

      {submitted && latestAttempt && (
        <Box as="section" className={styles.summary} aria-live="polite">
          <Box as="div" className={styles.summaryHeading}>
            <CheckCircle2 size={20} aria-hidden="true" />
            <Box as="div">
              <Typography as="h2" variant="subtitle">Checkpoint registrado</Typography>
              <Typography variant="caption">{correctCount} de {checkpoint.questions.length} respostas corretas nesta tentativa. Use o resultado como orientação para revisar, não como nota final.</Typography>
            </Box>
          </Box>
          <Box as="div" className={styles.skillResults}>
            {(['comprehension', 'vocabulary', 'grammar'] as const).map((skill) => {
              const skillAnswers = latestAttempt.answers.filter((answer) => answer.skill === skill)
              const skillCorrect = skillAnswers.filter((answer) => answer.correct).length
              return (
                <Tag key={skill} color={skillCorrect === skillAnswers.length ? 'green' : 'orange'}>
                  {JAPANESE_CHECKPOINT_SKILL_LABELS[skill]} · {skillCorrect}/{skillAnswers.length}
                </Tag>
              )
            })}
          </Box>
          {wrongAnswers.length > 0 ? (
            recoveryRecommendations.length > 0 ? (
              <Box as="div" className={styles.recommendations}>
                <Typography variant="label">Sugestões de retomada</Typography>
                <Typography variant="caption">As respostas indicam estes conteúdos para revisar antes de continuar:</Typography>
                {recoveryRecommendations.map((recovery) => {
                  const relatedSkills = recovery.skills.map((skill) => JAPANESE_CHECKPOINT_SKILL_LABELS[skill])
                  return (
                    <Box as="div" className={styles.recommendationRow} key={`${recovery.attemptId}-${recovery.lessonId}`}>
                      <Box as="div">
                        <Typography variant="label">{recovery.lessonTitle}</Typography>
                        <Typography variant="caption">Retome: {relatedSkills.join(' · ')}</Typography>
                      </Box>
                      <Button size="sm" variant="outline" endIcon={<ArrowRight size={14} aria-hidden="true" />} onClick={() => openRecoveryLesson(recovery)}>Revisar lição</Button>
                    </Box>
                  )
                })}
              </Box>
            ) : (
              <Callout tone="info" title="Retomada aberta">
                Você já abriu as lições sugeridas nesta tentativa. Refaça o checkpoint depois da revisão para conferir o que recuperou.
              </Callout>
            )
          ) : (
            <Callout tone="success" title="Você recuperou os três assuntos">
              Continue usando as revisões espaçadas para manter o conteúdo disponível na memória.
            </Callout>
          )}
        </Box>
      )}

      {!submitted && (
        <Callout tone="info" title="Tente lembrar antes de abrir a revisão">
          Responda às três perguntas. Se alguma resposta não estiver correta, a explicação mostrará qual lição retomar. Você poderá avançar depois de registrar a tentativa, sem nota mínima.
        </Callout>
      )}

      <Box as="div" className={styles.questions}>
        {checkpoint.questions.map((question, index) => {
          const result = resultByQuestion.get(question.id)
          return (
            <Box as="section" className={styles.question} key={question.id} aria-labelledby={`${question.id}-prompt`}>
              <Box as="div" className={styles.questionHeader}>
                <Typography as="span" variant="caption">Pergunta {index + 1} de {checkpoint.questions.length}</Typography>
                <Tag size="sm" color="blue">{JAPANESE_CHECKPOINT_SKILL_LABELS[question.skill]}</Tag>
              </Box>
              <Typography id={`${question.id}-prompt`} as="h2" variant="subtitle">{question.prompt}</Typography>
              <Box as="div" className={styles.options} role="group" aria-label={question.prompt}>
                {question.options.map((option) => {
                  const isSelected = selected[question.id] === option.id
                  const isCorrectOption = question.answer === option.id
                  return (
                    <Button
                      key={option.id}
                      variant={isSelected ? 'solid' : 'outline'}
                      color={submitted && isCorrectOption ? 'green' : submitted && isSelected ? 'red' : 'blue'}
                      aria-pressed={isSelected}
                      disabled={submitted}
                      onClick={() => setSelected((answers) => ({ ...answers, [question.id]: option.id }))}
                    >
                      {option.label}
                    </Button>
                  )
                })}
              </Box>
              {submitted && result && (
                <Callout tone={result.correct ? 'success' : 'danger'} role="status" title={result.correct ? 'Resposta correta' : 'Ponto para revisar'}>
                  {question.explanation}
                </Callout>
              )}
            </Box>
          )
        })}
      </Box>

      {storageWarning && <Callout tone="danger" role="alert">Não foi possível salvar todo o progresso neste navegador. Tente continuar novamente para guardar o checkpoint.</Callout>}

      <Box as="footer" className={styles.footer}>
        <Button variant="ghost" color="gray" onClick={() => navigate(japanesePaths.courseForLevel(unit.level))}>Voltar à trilha {unit.level}</Button>
        {submitted ? (
          <Button endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={continueCourse}>
            {unit.order === curriculum?.units.length && getNextJapaneseCourseStep(progress).kind === 'complete'
              ? `Concluir percurso ${unit.level}`
              : 'Continuar para a próxima etapa'}
          </Button>
        ) : (
          <Button disabled={!allQuestionsAnswered} onClick={submitCheckpoint} startIcon={<CheckCircle2 size={16} aria-hidden="true" />}>
            Registrar checkpoint
          </Button>
        )}
      </Box>

      {latestAttempt && !submitted && (
        <Box as="div" className={styles.previousAttempt}>
          <RotateCcw size={16} aria-hidden="true" />
          <Typography variant="caption">Tentativa anterior: {latestAttempt.answers.filter((answer) => answer.correct).length}/{latestAttempt.answers.length} corretas. Esta nova tentativa substituirá apenas a recomendação mais recente; o histórico é preservado.</Typography>
        </Box>
      )}
    </Box>
  )
}
