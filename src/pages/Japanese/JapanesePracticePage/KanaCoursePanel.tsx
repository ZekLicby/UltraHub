import { useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Box, Button, Callout, JapaneseAudioButton, ProgressBar, Tag, Typography } from '../../../components'
import {
  getJapaneseKanaCourseItems,
  JAPANESE_KANA_COURSE_LESSONS,
  JAPANESE_KANA_COURSE_LESSONS_BY_ID,
  type JapaneseKanaCourseItem,
} from '../../../modules/japanese/data/kanaCourse'
import { JAPANESE_N5_CURRICULUM } from '../../../modules/japanese/data/curriculum'
import {
  getNextJapaneseCourseStep,
  isJapaneseKanaCourseLessonUnlocked,
  readJapaneseCourseProgress,
  recordJapaneseKanaLessonAttempt,
  writeJapaneseCourseProgress,
  type JapaneseCourseProgress,
} from '../../../modules/japanese/learning/courseProgress'
import { appendLearningActivity, createActivityEvent } from '../../../modules/japanese/learning/analytics'
import { readJapaneseLearningData, writeJapaneseLearningData } from '../../../modules/japanese/learning/progress'
import { shuffle } from '../../../utils/shuffle'
import { japanesePaths } from '../../../navigation/pages'
import { TracePad } from './ActivityPanels'
import styles from './KanaCoursePanel.module.css'

interface KanaQuestion {
  target: JapaneseKanaCourseItem
  options: JapaneseKanaCourseItem[]
}

const QUESTIONS_PER_SESSION = 12
const PASS_RATE = 0.8

function makeQuestions(items: JapaneseKanaCourseItem[]): KanaQuestion[] {
  const targets = shuffle(items).slice(0, Math.min(QUESTIONS_PER_SESSION, items.length))
  return targets.map((target) => ({
    target,
    options: shuffle([
      target,
      ...shuffle(items.filter((item) => item.character !== target.character)).slice(0, 3),
    ]),
  }))
}

export function KanaCoursePanel({ lessonId }: { lessonId: string | null }) {
  const navigate = useNavigate()
  const [progress, setProgress] = useState<JapaneseCourseProgress>(readJapaneseCourseProgress)
  const [phase, setPhase] = useState<'learn' | 'quiz' | 'result'>('learn')
  const [questions, setQuestions] = useState<KanaQuestion[]>([])
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [passed, setPassed] = useState(false)
  const [storageWarning, setStorageWarning] = useState(false)
  const startedAt = useRef(0)

  const lesson = lessonId ? JAPANESE_KANA_COURSE_LESSONS_BY_ID.get(lessonId) : undefined
  const items = useMemo(() => lesson ? getJapaneseKanaCourseItems(lesson) : [], [lesson])
  const unlocked = lesson ? isJapaneseKanaCourseLessonUnlocked(lesson.id, progress) : false
  const question = questions[questionIndex]
  const unit = lesson ? JAPANESE_N5_CURRICULUM.units.find((candidate) => candidate.id === lesson.unitId) : undefined
  const order = lesson ? JAPANESE_KANA_COURSE_LESSONS.findIndex((candidate) => candidate.id === lesson.id) + 1 : 0
  const total = JAPANESE_KANA_COURSE_LESSONS.length

  const startQuiz = () => {
    setQuestions(makeQuestions(items))
    setQuestionIndex(0)
    setSelected(null)
    setCorrectCount(0)
    setPhase('quiz')
    startedAt.current = Date.now()
  }

  const answerQuestion = (character: string) => {
    if (selected || !question) return
    const nextCorrectCount = correctCount + (character === question.target.character ? 1 : 0)
    setSelected(character)
    setCorrectCount(nextCorrectCount)
  }

  const continueQuiz = () => {
    if (!selected || !lesson || !question) return
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((index) => index + 1)
      setSelected(null)
      return
    }

    const nextPassed = correctCount / questions.length >= PASS_RATE
    const now = new Date()
    const updated = recordJapaneseKanaLessonAttempt(progress, lesson.id, correctCount, questions.length, now)
    setProgress(updated)
    setPassed(nextPassed)
    setPhase('result')
    if (!writeJapaneseCourseProgress(updated)) setStorageWarning(true)

    const learningData = appendLearningActivity(
      readJapaneseLearningData(),
      createActivityEvent({
        skill: 'kana',
        kind: 'kana',
        label: `Kana N5 · ${lesson.title}`,
        durationSeconds: (now.getTime() - startedAt.current) / 1000,
        correct: nextPassed,
      }, now),
    )
    if (!writeJapaneseLearningData(learningData)) setStorageWarning(true)
  }

  const continueCourse = () => {
    const next = getNextJapaneseCourseStep(progress)
    if (next.kind === 'kana') {
      navigate(`${japanesePaths.kanaCourse}&lesson=${encodeURIComponent(next.id)}`)
    } else if (next.kind === 'lesson') {
      navigate(`${japanesePaths.lesson}?lesson=${encodeURIComponent(next.id)}`)
    } else if (next.kind === 'checkpoint') {
      navigate(`${japanesePaths.checkpoint}?unit=${encodeURIComponent(next.unitId)}`)
    } else {
      navigate(japanesePaths.course)
    }
  }

  if (!lesson || !items.length) {
    const next = getNextJapaneseCourseStep(progress)
    if (next.kind === 'kana') {
      return (
        <Box as="section" className={styles.panel}>
          <Tag size="sm" color="blue">Preparação para o N5</Tag>
          <Typography as="h1" variant="display" size="xl">Kana no seu percurso N5</Typography>
          <Typography variant="body">A trilha está integrada às unidades para você aprender hiragana e katakana em partes e praticá-los antes de avançar.</Typography>
          <Button endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={() => navigate(`${japanesePaths.kanaCourse}&lesson=${encodeURIComponent(next.id)}`)}>
            Começar {JAPANESE_KANA_COURSE_LESSONS_BY_ID.get(next.id)?.title ?? 'a etapa'}
          </Button>
        </Box>
      )
    }
    return (
      <Box as="section" className={styles.panel}>
        <Callout tone="success" title="Etapas de kana do N5 concluídas">
          Você já percorreu os grupos de hiragana e katakana desta trilha. Continue praticando a leitura nos textos e use a revisão para os caracteres que ainda confundem.
        </Callout>
        <Button variant="outline" startIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={() => navigate(japanesePaths.course)}>Voltar à trilha N5</Button>
      </Box>
    )
  }

  if (!unlocked) {
    return (
      <Box as="section" className={styles.panel}>
        <Callout tone="info" title="Esta etapa ainda está bloqueada">
          Siga as etapas de kana anteriores e conclua o checkpoint da unidade anterior para chegar a este conteúdo.
        </Callout>
        <Button variant="outline" startIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={() => navigate(japanesePaths.course)}>Ver trilha N5</Button>
      </Box>
    )
  }

  const isCorrect = selected === question?.target.character
  const attempt = progress.kanaLessonAttempts[lesson.id]
  const threshold = Math.ceil(questions.length * PASS_RATE)

  return (
    <Box as="div" className={styles.panel}>
      <Button className={styles.back} variant="ghost" color="gray" size="sm" startIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={() => navigate(japanesePaths.course)}>
        Voltar à trilha N5
      </Button>

      <Box as="header" className={styles.heading}>
        <Box as="div" className={styles.headingCopy}>
          <Box as="div" className={styles.tags}>
            <Tag size="sm" color="blue">N5 · Escrita · Etapa {order} de {total}</Tag>
            <Tag size="sm" color={lesson.script === 'hiragana' ? 'blue' : lesson.script === 'katakana' ? 'gray' : 'green'}>
              {lesson.script === 'hiragana' ? 'Hiragana' : lesson.script === 'katakana' ? 'Katakana' : 'Ritmo e leitura'}
            </Tag>
          </Box>
          <Typography as="h1" variant="display" size="2xl">{lesson.title}</Typography>
          <Typography variant="body">{lesson.objective}</Typography>
        </Box>
        <Box as="div" className={styles.unitMeta}>
          <Typography variant="caption">{unit ? `Unidade ${unit.order} · ${unit.title}` : 'Trilha N5'}</Typography>
          {attempt && <Typography variant="caption">Melhor tentativa: {attempt.bestCorrect}/{attempt.lastTotal}</Typography>}
        </Box>
      </Box>

      {phase === 'learn' && (
        <>
          <Box as="section" className={styles.learnSection} aria-labelledby="new-kana-title">
            <Box as="div" className={styles.sectionHeading}>
              <Box as="div">
                <Typography id="new-kana-title" as="h2" variant="subtitle">Conheça os sons desta etapa</Typography>
                <Typography variant="caption">Escute cada forma. O apoio de leitura é temporário; o exercício usa o áudio e os caracteres japoneses.</Typography>
              </Box>
              <Tag size="sm" color="gray">{items.length} formas</Tag>
            </Box>
            <Box as="div" className={styles.itemGrid}>
              {items.map((item) => (
                <Box as="div" key={item.character} className={styles.item}>
                  <Typography as="span" lang="ja" className={styles.character}>{item.character}</Typography>
                  <Typography variant="caption">{item.reading}</Typography>
                  <JapaneseAudioButton text={item.character} label="Ouvir" />
                </Box>
              ))}
            </Box>
            <Box as="ul" className={styles.notes}>
              {lesson.notes.map((note) => <li key={note}>{note}</li>)}
            </Box>
            {lesson.examples && lesson.examples.length > 0 && (
              <Box as="div" className={styles.examples}>
                {lesson.examples.map((example) => (
                  <Box as="div" key={`${example.japanese}-${example.note}`} className={styles.example}>
                    <Typography as="span" lang="ja" size="lg" weight="semibold">{example.japanese}</Typography>
                    <Typography variant="caption">{example.note}</Typography>
                    <JapaneseAudioButton text={example.japanese} label="Ouvir exemplo" />
                  </Box>
                ))}
              </Box>
            )}
            {items[0].character.length === 1 && (
              <TracePad target={items[0].character} label={`Área para praticar o traçado de ${items[0].character}`} />
            )}
          </Box>
          <Box as="footer" className={styles.footer}>
            <Typography variant="caption">Traçar é uma prática livre: esta tela não avalia a ordem dos traços.</Typography>
            <Button onClick={startQuiz} endIcon={<ArrowRight size={16} aria-hidden="true" />}>Praticar sem o apoio de leitura</Button>
          </Box>
        </>
      )}

      {phase === 'quiz' && question && (
        <Box as="section" className={styles.quiz} aria-labelledby="quiz-title">
          <Box as="div" className={styles.quizHeading}>
            <Box as="div">
              <Tag size="sm" color="blue">Recordação ativa · som para escrita</Tag>
              <Typography id="quiz-title" as="h2" variant="subtitle">Qual kana corresponde ao som?</Typography>
            </Box>
            <Typography variant="caption">{questionIndex + 1} de {questions.length}</Typography>
          </Box>
          <ProgressBar value={questionIndex + (selected ? 1 : 0)} max={questions.length} label="Progresso da prática" color="blue" size="sm" />
          <Box as="div" className={styles.audioPrompt}>
            <JapaneseAudioButton text={question.target.character} label="Ouvir o som" />
          </Box>
          <Box as="div" className={styles.options} role="group" aria-label="Escolha o caractere que corresponde ao áudio">
            {question.options.map((option) => {
              const isAnswer = option.character === question.target.character
              const isSelected = selected === option.character
              return (
                <Button
                  key={option.character}
                  className={styles.option}
                  variant={isSelected ? 'solid' : 'outline'}
                  color={selected && isAnswer ? 'green' : isSelected ? 'red' : 'blue'}
                  disabled={selected !== null}
                  aria-pressed={isSelected}
                  onClick={() => answerQuestion(option.character)}
                >
                  <span lang="ja">{option.character}</span>
                </Button>
              )
            })}
          </Box>
          {selected && (
            <Box as="div" className={styles.answerFeedback}>
              <Callout tone={isCorrect ? 'success' : 'danger'} role="status" title={isCorrect ? 'Som reconhecido' : `A resposta era ${question.target.character}`}>
                {isCorrect ? 'Boa recuperação. Ouça mais uma vez e compare a forma.' : `Este som corresponde a ${question.target.character} (${question.target.reading}). Retome a forma antes de seguir.`}
              </Callout>
              <Button onClick={continueQuiz} endIcon={<ArrowRight size={16} aria-hidden="true" />}>
                {questionIndex + 1 === questions.length ? 'Ver resultado' : 'Próximo som'}
              </Button>
            </Box>
          )}
        </Box>
      )}

      {phase === 'result' && (
        <Box as="section" className={styles.result} aria-labelledby="result-title">
          <Tag size="sm" color={passed ? 'green' : 'orange'}>{passed ? 'Etapa concluída' : 'Mais uma rodada de prática'}</Tag>
          <Typography id="result-title" as="h2" variant="title">Você acertou {correctCount} de {questions.length}</Typography>
          <Typography variant="body">
            {passed
              ? `Você alcançou o critério de ${threshold}/${questions.length}. Isso registra a prática desta etapa; a retenção ainda será reforçada ao longo das próximas unidades.`
              : `Para avançar, tente acertar pelo menos ${threshold} de ${questions.length}. Volte aos sons que confundiram e pratique mais uma vez.`}
          </Typography>
          {storageWarning && <Callout tone="danger" role="alert">Não foi possível salvar o progresso neste navegador.</Callout>}
          <Box as="div" className={styles.resultActions}>
            {passed ? (
              <Button endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={continueCourse}>Continuar trilha N5</Button>
            ) : (
              <Button startIcon={<RotateCcw size={16} aria-hidden="true" />} onClick={startQuiz}>Praticar de novo</Button>
            )}
            <Button variant="outline" onClick={() => navigate(japanesePaths.course)}>Ver mapa completo</Button>
          </Box>
        </Box>
      )}
    </Box>
  )
}
