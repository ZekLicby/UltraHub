import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Box, Button, Callout, Input, JapaneseAudioButton, ProgressBar, Tag, Typography } from '../../../components'
import { findJapaneseLessonContext } from '../../../modules/japanese/data/courseLessons'
import { formatAnswerList, isLetterCorrect, isWordCorrect } from '../../../modules/japanese/game/answers'
import { WORD_MAX_MEANING_LENGTH, WORD_MAX_SOUND_LENGTH } from '../../../modules/japanese/data/words'
import { appendLearningActivity, createActivityEvent } from '../../../modules/japanese/learning/analytics'
import {
  getCompletedJapaneseCourseVocabulary,
  getSavedJapaneseCourseSentenceIds,
  readJapaneseCourseProgress,
} from '../../../modules/japanese/learning/courseProgress'
import { readJapanesePreferences } from '../../../modules/japanese/learning/preferences'
import { createJapaneseStudyPlan, readJapaneseLearningData, writeJapaneseLearningData } from '../../../modules/japanese/learning/progress'
import { reviewRatings, scheduleReview } from '../../../modules/japanese/learning/scheduler'
import type { JapaneseReviewItem } from '../../../modules/japanese/learning/types'
import { japanesePaths } from '../../../navigation/pages'
import styles from './ReviewPage.module.css'

const itemLabel = (item: JapaneseReviewItem): string => {
  if (item.kind === 'hiragana') return 'Hiragana'
  if (item.kind === 'sentence') return 'Frase minerada'
  return 'Palavra da frase'
}

const itemText = (item: JapaneseReviewItem): string => {
  if (item.kind === 'hiragana') return item.letter.char
  if (item.kind === 'sentence') return item.sentence.japanese
  return item.word.japanese
}

const answerLabelFor = (item: JapaneseReviewItem): string => {
  if (item.kind === 'hiragana') return 'Que som representa?'
  if (item.kind === 'sentence') return 'Qual é o sentido desta frase?'
  if (item.mode === 'meaning') return 'O que significa?'
  return item.word.readingKana ? 'Como se lê em kana?' : 'Como se lê?'
}

const expectedAnswerFor = (item: JapaneseReviewItem): string => {
  if (item.kind === 'hiragana') return formatAnswerList([item.letter.romaji, ...(item.letter.alt ?? [])])
  if (item.kind === 'sentence') return item.sentence.meaning
  return formatAnswerList(item.word.acceptedAnswers[item.mode])
}

const answerIsCorrect = (item: JapaneseReviewItem, answer: string): boolean => {
  if (item.kind === 'hiragana') return isLetterCorrect(item.letter, answer)
  if (item.kind === 'sentence') return false
  return isWordCorrect(item.word, item.mode, answer)
}

const answerMaxLength = (item: JapaneseReviewItem): number => {
  if (item.kind === 'hiragana') return Math.max(item.letter.romaji.length, ...(item.letter.alt ?? []).map((value) => value.length))
  if (item.kind === 'sentence') return Math.max(200, item.sentence.meaning.length * 2)
  const acceptedAnswers = item.word.acceptedAnswers[item.mode]
  return Math.max(
    item.mode === 'meaning' ? WORD_MAX_MEANING_LENGTH : WORD_MAX_SOUND_LENGTH,
    item.word.readingKana?.length ?? 0,
    ...acceptedAnswers.map((value) => value.length),
  )
}

const contextFor = (item: JapaneseReviewItem): string | null => {
  if (item.kind !== 'word') return null
  return findJapaneseLessonContext(item.word.japanese)
}

const formatReviewDate = (date: string): string =>
  new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(date))

const grades = [
  { rating: reviewRatings.again, label: 'De novo', detail: 'Não lembrei', color: 'orange' as const },
  { rating: reviewRatings.hard, label: 'Difícil', detail: 'Com esforço', color: 'orange' as const },
  { rating: reviewRatings.good, label: 'Bom', detail: 'Lembrei', color: 'blue' as const },
  { rating: reviewRatings.easy, label: 'Fácil', detail: 'Imediato', color: 'green' as const },
]

export function ReviewPage() {
  const navigate = useNavigate()
  const preferences = readJapanesePreferences()
  const [courseProgress] = useState(readJapaneseCourseProgress)
  const [initialData] = useState(readJapaneseLearningData)
  const [plan] = useState(() => createJapaneseStudyPlan(
    initialData,
    new Date(),
    getCompletedJapaneseCourseVocabulary(courseProgress),
    getSavedJapaneseCourseSentenceIds(courseProgress),
  ))
  const [learningData, setLearningData] = useState(initialData)
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [answer, setAnswer] = useState('')
  const [answerCorrect, setAnswerCorrect] = useState<boolean | null>(null)
  const [grade, setGrade] = useState<(typeof grades)[number] | null>(null)
  const [reviewedCount, setReviewedCount] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [saving, setSaving] = useState(false)
  const [completed, setCompleted] = useState(plan.items.length === 0)
  const [storageWarning, setStorageWarning] = useState(false)
  const [scheduleError, setScheduleError] = useState(false)
  const [nextDueAt, setNextDueAt] = useState<string | null>(null)
  const [showReadingHint, setShowReadingHint] = useState(false)
  const reviewStartedAt = useRef(0)
  const item = plan.items[index]

  useEffect(() => {
    reviewStartedAt.current = Date.now()
  }, [])

  const recordGrade = async (selectedGrade: (typeof grades)[number]) => {
    if (!item || !revealed || (item.kind === 'sentence' && answerCorrect === null) || grade || saving) return
    setSaving(true)
    setScheduleError(false)
    try {
      const correct = answerCorrect ?? false
      const outcome = await scheduleReview(learningData, item, selectedGrade.rating, correct)
      const now = new Date()
      const nextData = appendLearningActivity(
        outcome.data,
        createActivityEvent({
          skill: item.kind === 'hiragana' ? 'kana' : item.kind === 'sentence' ? 'reading' : 'vocabulary',
          kind: 'review',
          label: item.kind === 'sentence'
            ? `Frase minerada · ${item.sentence.lessonTitle}`
            : `Revisão · ${itemText(item)}`,
          durationSeconds: (now.getTime() - reviewStartedAt.current) / 1000,
          correct,
        }, now),
      )
      setLearningData(nextData)
      if (!writeJapaneseLearningData(nextData)) setStorageWarning(true)
      setGrade(selectedGrade)
      setNextDueAt(outcome.dueAt)
      setReviewedCount((count) => count + 1)
      if (correct) setCorrectCount((count) => count + 1)
    } catch {
      setScheduleError(true)
    } finally {
      setSaving(false)
    }
  }

  const advance = () => {
    if (!grade) return
    if (index + 1 >= plan.items.length) {
      setCompleted(true)
      return
    }
    setIndex((current) => current + 1)
    setRevealed(false)
    setAnswer('')
    setAnswerCorrect(null)
    setGrade(null)
    setNextDueAt(null)
    setShowReadingHint(false)
    reviewStartedAt.current = Date.now()
  }

  if (completed) {
    const empty = plan.items.length === 0
    return (
      <Box as="div" className={styles.screen}>
        <Box className={styles.summary}>
          <Tag size="sm" color="blue">Revisão espaçada · SRS</Tag>
          <Typography as="h1" variant="title" size="2xl">{empty ? 'Você está em dia!' : 'Revisão concluída'}</Typography>
          <Typography variant="body">
            {empty
              ? 'Não há revisões vencidas nem itens novos para hoje. Você pode praticar livremente ou voltar mais tarde.'
              : `Você revisou ${reviewedCount} ${reviewedCount === 1 ? 'item' : 'itens'} e acertou ${correctCount} ${correctCount === 1 ? 'resposta' : 'respostas'}.`}
          </Typography>
          {storageWarning && <Callout tone="danger" role="alert">O progresso desta sessão não foi salvo neste navegador.</Callout>}
          <Box as="div" className={styles.summaryActions}>
            <Button onClick={() => navigate('/languages/japanese')}>Voltar ao japonês</Button>
            <Button variant="outline" color="gray" onClick={() => navigate(japanesePaths.practice)}>Treino livre</Button>
          </Box>
        </Box>
      </Box>
    )
  }

  if (!item) return null

  const text = itemText(item)
  const context = contextFor(item)
  const answerLabel = answerLabelFor(item)
  const readingHint = item.kind === 'hiragana'
    ? item.letter.romaji
    : item.kind === 'word' && item.mode === 'sound'
      ? item.word.readingKana ? null : item.word.romanization
      : null

  const submitAnswer = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!answer.trim() || revealed) return
    setAnswerCorrect(item.kind === 'sentence' ? null : answerIsCorrect(item, answer))
    setRevealed(true)
  }

  const revealWithoutAnswer = () => {
    if (revealed) return
    setAnswerCorrect(false)
    setRevealed(true)
  }

  return (
    <Box as="div" className={styles.screen}>
      <Box as="header" className={styles.pageHeading}>
        <Box as="div">
          <Button variant="ghost" color="gray" size="sm" startIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={() => navigate('/languages/japanese')}>Voltar ao japonês</Button>
          <Typography as="h1" variant="display" size="2xl">Revisão espaçada</Typography>
        </Box>
        <Typography variant="caption">Uma resposta por vez, no seu ritmo.</Typography>
      </Box>

      <Box as="div" className={styles.top}>
        <ProgressBar
          value={reviewedCount}
          max={plan.items.length}
          label={`${reviewedCount} de ${plan.items.length} itens revisados`}
          className={styles.progress}
        />
        <Typography variant="caption">{index + 1} de {plan.items.length}</Typography>
      </Box>

      <Box className={styles.panel} aria-labelledby="review-item">
        <Box as="div" className={styles.cardHeading}>
          <Tag size="sm" color="blue">{itemLabel(item)}</Tag>
          <Typography variant="caption">Responda antes de conferir.</Typography>
        </Box>

        <Box as="div" className={styles.prompt}>
          <Typography id="review-item" as="h2" lang="ja" className={styles.promptText} style={{ fontSize: 'clamp(3.2rem, 10vw, 5.6rem)', lineHeight: 1.2, fontWeight: 500 }}>{text}</Typography>
          {preferences.audioBeforeReveal === !revealed && <JapaneseAudioButton text={text} label="Ouvir áudio" rate={preferences.audioSpeed} />}
          {!revealed && preferences.romajiSupport === 'temporary' && readingHint && (
            <Button variant="ghost" color="gray" size="sm" onClick={() => setShowReadingHint(true)} disabled={showReadingHint}>
              {showReadingHint ? `Dica de leitura: ${readingHint}` : 'Preciso de uma dica de leitura'}
            </Button>
          )}
        </Box>

        {!revealed ? (
          <>
            <form className={styles.answerForm} onSubmit={submitAnswer}>
              <Input
                label={answerLabel}
                helperText={item.kind === 'hiragana'
                  ? 'Kana representa sons, não significados. Escreva o som usando romaji.'
                  : item.kind === 'sentence'
                    ? 'Explique o sentido com suas palavras; não precisa traduzir literalmente.'
                    : item.mode === 'meaning'
                      ? 'Escreva o significado em português.'
                      : item.word.readingKana
                        ? 'Escreva a leitura em hiragana ou katakana, sem romaji.'
                        : 'Escreva a leitura usando romaji.'}
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder={item.kind === 'sentence'
                  ? 'Escreva o que a frase comunica'
                  : item.kind === 'hiragana' || item.mode === 'sound'
                    ? item.kind === 'word' && item.word.readingKana ? 'Digite a leitura em kana' : 'Digite a leitura'
                    : 'Digite o significado'}
                maxLength={answerMaxLength(item)}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                required
                fullWidth
              />
              <Button className={styles.revealButton} type="submit" size="lg" disabled={!answer.trim()}>
                {item.kind === 'sentence' ? 'Revelar sentido' : 'Conferir resposta'}
              </Button>
            </form>
            <Button className={styles.skipAnswer} variant="ghost" color="gray" onClick={revealWithoutAnswer}>
              Não lembro, revelar resposta
            </Button>
          </>
        ) : (
          <>
            {item.kind === 'sentence' && answerCorrect === null ? (
              <Callout tone="info" role="status" title="Compare com o sentido da frase">
                Confira a explicação abaixo e avalie se você recuperou a ideia principal. A formulação não precisa ser literal.
              </Callout>
            ) : (
              <Callout
                tone={answerCorrect ? 'success' : 'danger'}
                role="status"
                title={answerCorrect ? 'Resposta correta' : 'Resposta incorreta'}
              >
                {answerCorrect
                  ? 'Boa recuperação. Agora confira o exemplo e avalie o esforço para ajustar a próxima revisão.'
                  : `Resposta esperada: ${expectedAnswerFor(item)}`}
              </Callout>
            )}
            <Box as="section" className={styles.revealed} aria-label="Significado e exemplo">
              {item.kind === 'sentence' ? (
                <>
                  <Box as="div" className={styles.meaningRow}>
                    <Typography as="span" lang="ja" variant="subtitle">{item.sentence.japanese}</Typography>
                    <Typography variant="body">Sentido: {item.sentence.meaning}</Typography>
                    <Typography variant="caption">Exemplo da lição “{item.sentence.lessonTitle}”.</Typography>
                  </Box>
                  <Box as="div" className={styles.example}>
                    <Typography variant="caption">Ouça novamente e compare o sentido geral.</Typography>
                    <JapaneseAudioButton text={item.sentence.japanese} label="Ouvir frase" rate={preferences.audioSpeed} />
                  </Box>
                  {answer.trim() && <Typography variant="caption">Sua resposta: “{answer.trim()}”</Typography>}
                </>
              ) : item.kind === 'word' ? (
                <>
                  <Box as="div" className={styles.meaningRow}>
                    <Typography as="span" lang="ja" variant="subtitle">{item.word.japanese}</Typography>
                    <Typography variant="body">{item.word.meaning}</Typography>
                    <Typography variant="caption">
                      {item.word.readingKana ? `Leitura em kana: ${item.word.readingKana}` : `Leitura: ${item.word.romanization}`}
                    </Typography>
                  </Box>
                  {context ? (
                    <Box as="div" className={styles.example}>
                      <Typography as="p" lang="ja" variant="body">{context}</Typography>
                      <JapaneseAudioButton text={context} label="Ouvir frase" rate={preferences.audioSpeed} />
                    </Box>
                  ) : (
                    <Typography variant="caption">Uma frase contextual ainda não está cadastrada para esta palavra.</Typography>
                  )}
                </>
              ) : (
                <Box as="div" className={styles.meaningRow}>
                  <Typography as="span" lang="ja" variant="subtitle">{item.letter.char}</Typography>
                  <Typography variant="body">Som: {item.letter.romaji}</Typography>
                  <Typography variant="caption">Depois de reconhecer, pratique a escrita no módulo de kana.</Typography>
                </Box>
              )}
            </Box>

            {item.kind === 'sentence' && answerCorrect === null ? (
              <Box as="div" className={styles.selfAssessment}>
                <Typography variant="label">Você recuperou a ideia principal?</Typography>
                <Box as="div" className={styles.gradeButtons}>
                  <Button color="green" variant="outline" onClick={() => setAnswerCorrect(true)}>Sim, recuperei</Button>
                  <Button color="orange" variant="outline" onClick={() => setAnswerCorrect(false)}>Não desta vez</Button>
                </Box>
              </Box>
            ) : grade ? (
              <Box as="div" className={styles.gradedState}>
                <Callout tone={grade.rating === reviewRatings.again ? 'danger' : grade.rating === reviewRatings.hard ? 'info' : 'success'} role="status"
                  title={grade.rating === reviewRatings.again ? 'Vamos reforçar este item' : grade.rating === reviewRatings.hard ? 'Lembrada com esforço' : grade.rating === reviewRatings.easy ? 'Lembrou sem esforço' : 'Boa recuperação'}>
                  {grade.rating === reviewRatings.again
                    ? 'Sua resposta volta mais cedo para fortalecer a lembrança.'
                    : 'A avaliação foi registrada e o próximo intervalo foi ajustado pelo SRS.'}
                </Callout>
                {nextDueAt && <Typography variant="caption">Próxima revisão: {formatReviewDate(nextDueAt)}</Typography>}
                <Button onClick={advance} endIcon={<ArrowRight size={16} aria-hidden="true" />}>
                  {index + 1 >= plan.items.length ? 'Concluir sessão' : 'Próximo item'}
                </Button>
              </Box>
            ) : (
              <Box as="div" className={styles.grading}>
                <Box as="div" className={styles.gradingHeading}>
                  <Typography variant="label">Como foi lembrar?</Typography>
                  <Typography variant="caption">Sua avaliação define quando o item voltará.</Typography>
                </Box>
                <Box as="div" className={styles.gradeButtons}>
                  {grades.map((option) => (
                    <Button key={option.label} color={option.color} variant={option.rating === reviewRatings.good ? 'solid' : 'outline'} disabled={saving} onClick={() => void recordGrade(option)}>
                      <span className={styles.gradeLabel}>{option.label}</span>
                      <span className={styles.gradeDetail}>{option.detail}</span>
                    </Button>
                  ))}
                </Box>
              </Box>
            )}
          </>
        )}

        {scheduleError && <Callout tone="danger" role="alert">Não foi possível calcular o próximo intervalo. Escolha uma avaliação novamente.</Callout>}
        {storageWarning && <Callout tone="danger" role="alert">O navegador não permitiu salvar o progresso. A revisão pode ser perdida ao sair.</Callout>}
        <Typography className={styles.srsNote} variant="caption" color="text-subtle"><RotateCcw size={14} aria-hidden="true" /> Repetição espaçada baseada nas suas avaliações de recordação.</Typography>
      </Box>
    </Box>
  )
}
