import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookmarkCheck, BookmarkPlus, Check, ChevronDown, ChevronRight, ChevronUp, GraduationCap } from 'lucide-react'
import { Navigate, useNavigate, useSearchParams } from 'react-router'
import { Box, Button, Callout, JapaneseAudioButton, Tag, Textarea, Typography } from '../../../components'
import { appendLearningActivity, createActivityEvent } from '../../../modules/japanese/learning/analytics'
import { JAPANESE_AVAILABLE_CURRICULA, getJapaneseCurriculum } from '../../../modules/japanese/data/curriculumLevels'
import { JAPANESE_COURSE_LESSONS, JAPANESE_COURSE_LESSONS_BY_ID } from '../../../modules/japanese/data/courseLessons'
import { japaneseCourseSentenceId } from '../../../modules/japanese/data/sentenceMining'
import { getJapaneseKanaCourseItems, JAPANESE_KANA_COURSE_LESSONS } from '../../../modules/japanese/data/kanaCourse'
import {
  completeJapaneseCourseLesson,
  getNextJapaneseCourseStep,
  isJapaneseCourseLessonUnlocked,
  readJapaneseCourseProgress,
  saveJapaneseCourseSentenceForReview,
  saveJapaneseCourseVocabularyForReview,
  saveJapaneseCourseResponse,
  writeJapaneseCourseProgress,
  type JapaneseCourseProgress,
} from '../../../modules/japanese/learning/courseProgress'
import { readJapanesePreferences } from '../../../modules/japanese/learning/preferences'
import { readJapaneseLearningData, writeJapaneseLearningData } from '../../../modules/japanese/learning/progress'
import { japanesePaths } from '../../../navigation/pages'
import styles from './LessonPage.module.css'

const SENTENCE_STORAGE_KEY = 'ultrahub-japanese-sentences'
const isJapaneseKana = (character: string) => /[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(character)

export function LessonPage() {
  const [searchParams] = useSearchParams()
  const requestedLessonId = searchParams.get('lesson')

  return <LessonSession key={requestedLessonId ?? 'next-lesson'} requestedLessonId={requestedLessonId} />
}

function LessonSession({ requestedLessonId }: { requestedLessonId: string | null }) {
  const navigate = useNavigate()
  const preferences = readJapanesePreferences()
  const [courseProgress, setCourseProgress] = useState<JapaneseCourseProgress>(readJapaneseCourseProgress)
  const nextStep = getNextJapaneseCourseStep(courseProgress)
  const lessonId = requestedLessonId ?? (nextStep.kind === 'lesson' ? nextStep.id : '')
  const [answer, setAnswer] = useState<string | null>(null)
  const [production, setProduction] = useState(courseProgress.responses[lessonId] ?? '')
  const [showTranslation, setShowTranslation] = useState(false)
  const [showProductionModel, setShowProductionModel] = useState(false)
  const [expandedVocabularyId, setExpandedVocabularyId] = useState<string | null>(null)
  const [storageWarning, setStorageWarning] = useState(false)
  const startedAt = useRef(0)

  const lesson = JAPANESE_COURSE_LESSONS_BY_ID.get(lessonId)
  const unit = lesson
    ? getJapaneseCurriculum(lesson.level)?.units.find((candidate) => candidate.id === lesson.unitId)
    : undefined
  const lessonCount = lesson ? JAPANESE_COURSE_LESSONS.filter((candidate) => candidate.level === lesson.level).length : 0
  const isComplete = lesson ? courseProgress.completedLessonIds.includes(lesson.id) : false
  const isUnlocked = lesson ? isJapaneseCourseLessonUnlocked(lesson.id, courseProgress) : false
  const isCorrect = lesson ? answer === lesson.recallAnswer : false
  const learnedKana = useMemo(() => {
    const completed = new Set(courseProgress.completedKanaLessonIds)
    return new Set(
      JAPANESE_KANA_COURSE_LESSONS
        .filter((kanaLesson) => completed.has(kanaLesson.id) && courseProgress.kanaLessonAttempts[kanaLesson.id]?.completedAt)
        .flatMap((kanaLesson) => getJapaneseKanaCourseItems(kanaLesson))
        .flatMap((item) => [...item.character]),
    )
  }, [courseProgress.completedKanaLessonIds, courseProgress.kanaLessonAttempts])

  useEffect(() => {
    startedAt.current = Date.now()
  }, [lessonId])

  const saveProduction = (response: string) => {
    setProduction(response)
    setShowProductionModel(false)
    const updatedProgress = saveJapaneseCourseResponse(courseProgress, lessonId, response)
    setCourseProgress(updatedProgress)
    if (!writeJapaneseCourseProgress(updatedProgress)) setStorageWarning(true)
  }

  const saveVocabularyForReview = (japanese: string) => {
    const updatedProgress = saveJapaneseCourseVocabularyForReview(courseProgress, japanese)
    setCourseProgress(updatedProgress)
    if (!writeJapaneseCourseProgress(updatedProgress)) setStorageWarning(true)
  }

  const saveSentenceForReview = (sentenceId: string) => {
    const updatedProgress = saveJapaneseCourseSentenceForReview(courseProgress, sentenceId)
    setCourseProgress(updatedProgress)
    if (!writeJapaneseCourseProgress(updatedProgress)) setStorageWarning(true)
  }

  const goToCourse = () => navigate(japanesePaths.courseForLevel(lesson?.level ?? 'N5'))
  const checkpointPath = (unitId: string) => {
    const unit = JAPANESE_AVAILABLE_CURRICULA.flatMap((curriculum) => curriculum.units).find((candidate) => candidate.id === unitId)
    return `${japanesePaths.checkpointForLevel(unit?.level ?? lesson?.level ?? 'N5')}?unit=${encodeURIComponent(unitId)}`
  }

  const completeLesson = () => {
    if (!lesson || answer === null || isComplete) return

    const updatedCourseProgress = completeJapaneseCourseLesson(courseProgress, lesson.id, production)
    setCourseProgress(updatedCourseProgress)
    if (!writeJapaneseCourseProgress(updatedCourseProgress)) setStorageWarning(true)

    const now = new Date()
    let learningData = appendLearningActivity(
      readJapaneseLearningData(),
      createActivityEvent({
        skill: 'reading',
        kind: 'lesson',
        label: `${lesson.level} · ${lesson.title}`,
        durationSeconds: (now.getTime() - startedAt.current) / 1000,
        correct: answer === lesson.recallAnswer,
      }, now),
    )

    if (production.trim()) {
      learningData = appendLearningActivity(
        learningData,
        createActivityEvent({
          skill: 'writing',
          kind: 'writing',
          label: `Produção · ${lesson.title}`,
          durationSeconds: (now.getTime() - startedAt.current) / 1000,
        }, now),
      )
      try {
        const stored = localStorage.getItem(SENTENCE_STORAGE_KEY)
        const sentences: string[] = stored ? JSON.parse(stored) : []
        if (!sentences.includes(production.trim())) {
          localStorage.setItem(SENTENCE_STORAGE_KEY, JSON.stringify([...sentences, production.trim()]))
        }
      } catch {
        setStorageWarning(true)
      }
    }

    if (!writeJapaneseLearningData(learningData)) setStorageWarning(true)

    const followingStep = getNextJapaneseCourseStep(updatedCourseProgress)
    if (followingStep.kind === 'kana') navigate(`${japanesePaths.kanaCourse}&lesson=${encodeURIComponent(followingStep.id)}`)
    else if (followingStep.kind === 'lesson') navigate(`${japanesePaths.lesson}?lesson=${encodeURIComponent(followingStep.id)}`)
    else if (followingStep.kind === 'checkpoint') navigate(checkpointPath(followingStep.unitId))
    else goToCourse()
  }

  const continueCourse = () => {
    const followingStep = getNextJapaneseCourseStep(courseProgress)
    if (followingStep.kind === 'kana') navigate(`${japanesePaths.kanaCourse}&lesson=${encodeURIComponent(followingStep.id)}`)
    else if (followingStep.kind === 'lesson') navigate(`${japanesePaths.lesson}?lesson=${encodeURIComponent(followingStep.id)}`)
    else if (followingStep.kind === 'checkpoint') navigate(checkpointPath(followingStep.unitId))
    else goToCourse()
  }

  if (!requestedLessonId && nextStep.kind === 'checkpoint') {
    return <Navigate to={checkpointPath(nextStep.unitId)} replace />
  }

  if (!requestedLessonId && nextStep.kind === 'kana') {
    return <Navigate to={`${japanesePaths.kanaCourse}&lesson=${encodeURIComponent(nextStep.id)}`} replace />
  }

  if (!requestedLessonId && nextStep.kind === 'complete') {
    return <Navigate to={japanesePaths.courseForLevel(JAPANESE_AVAILABLE_CURRICULA.at(-1)?.level ?? 'N5')} replace />
  }

  if (!lesson || !unit) return null

  if (!isUnlocked) {
    return (
      <Box as="div" className={styles.page}>
        <Callout tone="info" title="Esta etapa ainda está bloqueada">
          Conclua as etapas anteriores da trilha {lesson.level} para chegar a este conteúdo.
        </Callout>
        <Button onClick={goToCourse} startIcon={<ArrowLeft size={16} aria-hidden="true" />}>Voltar à trilha {lesson.level}</Button>
      </Box>
    )
  }

  const isBeginnerIntroduction = lesson.id === 'n5-greetings-and-sounds'
  const allPassageKanaLearned = [...new Set([...lesson.passage].filter(isJapaneseKana))]
    .every((character) => learnedKana.has(character))

  return (
    <Box as="div" className={styles.page}>
      <Box as="div" className={styles.breadcrumb}>
        <Button variant="ghost" color="gray" size="sm" startIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={goToCourse}>Trilha {lesson.level}</Button>
        <ChevronRight size={14} aria-hidden="true" />
        <span>{unit.title}</span>
        <ChevronRight size={14} aria-hidden="true" />
        <span>Lição {lesson.order} de {lessonCount}</span>
      </Box>

      <Box as="header" className={styles.heading}>
        <Box as="div" className={styles.headingCopy}>
          <Box as="div" className={styles.eyebrow}>
            <Tag size="sm" color="blue">{lesson.level} · {lesson.order}/{lessonCount}</Tag>
            <Typography variant="caption">{lesson.topic}</Typography>
          </Box>
          <Typography as="h1" variant="display" size="2xl">{lesson.title}</Typography>
          <Typography variant="body">{lesson.objective}</Typography>
        </Box>
        {isComplete && <Tag size="sm" color="green"><Check size={14} aria-hidden="true" /> Lição concluída</Tag>}
      </Box>

      <Box as="div" className={styles.lessonSequence}>
        <span><b>1</b> Entenda o contexto</span><ChevronRight size={14} aria-hidden="true" />
        <span><b>2</b> Estude o padrão</span><ChevronRight size={14} aria-hidden="true" />
        <span><b>3</b> Responda e use</span>
      </Box>

      <Box as="div" className={styles.mainGrid}>
        <Box as="div" className={styles.leftColumn}>
          <Box as="article" className={styles.card} aria-labelledby="story-title">
            <Box as="div" className={styles.sectionHeading}>
              <Box as="div"><Typography id="story-title" as="h2" variant="subtitle">Leia e escute pelo contexto</Typography><Typography variant="caption">Primeiro tente compreender sem consultar a tradução.</Typography></Box>
              <Tag size="sm" color="gray">{lesson.passage.split('\n').filter(Boolean).length} trechos</Tag>
            </Box>
            <Typography as="p" variant="body" size="2xl" lang="ja" className={styles.passage}>
              {isBeginnerIntroduction && !allPassageKanaLearned
                ? [...lesson.passage].map((character, index) => character === '\n'
                  ? <br key={`break-${index}`} />
                  : <span key={`${character}-${index}`}>
                    {isJapaneseKana(character) && learnedKana.has(character)
                      ? <mark className={styles.knownKana} title="Kana de uma etapa já praticada">{character}</mark>
                      : character}
                  </span>)
                : lesson.passage}
            </Typography>
            {isBeginnerIntroduction && (
              <Box as="aside" className={styles.kanaGuide} aria-label="Orientação de leitura para iniciante">
                <Box as="div" className={styles.kanaGuideHeader}>
                  <Typography variant="label">Leitura guiada para começar</Typography>
                  <Typography variant="caption">
                    {allPassageKanaLearned
                      ? 'Você já praticou os kana desta passagem. Tente ler antes de ouvir e use o contexto se alguma palavra ainda não vier à memória.'
                      : 'Não precisa decifrar todo o diálogo agora. Ouça a cena e use o contexto; os caracteres destacados aparecem em etapas de kana que você já praticou, e os demais serão ensinados aos poucos.'}
                  </Typography>
                </Box>
                <Box as="div" className={styles.kanaGuideExample}>
                  <Box as="div" className={styles.kanaGuideWord}>
                    <Typography as="span" lang="ja" size="xl" weight="semibold">あさ</Typography>
                    <Typography variant="caption">“manhã” · あ e さ já aparecem na primeira etapa.</Typography>
                  </Box>
                  <JapaneseAudioButton text="あさ" label="Ouvir あさ" rate={preferences.audioSpeed} />
                </Box>
                <Box as="div" className={styles.kanaGuideLegend}>
                  {allPassageKanaLearned ? (
                    <Typography variant="caption">Todos os kana desta passagem aparecem em etapas que você já praticou.</Typography>
                  ) : (
                    <>
                      <Box as="span" className={styles.kanaLegendItem}>
                        <span lang="ja" className={styles.kanaLegendKnown}>あ</span>
                        <Typography variant="caption">Destacado: kana já praticado</Typography>
                      </Box>
                      <Box as="span" className={styles.kanaLegendItem}>
                        <span lang="ja" className={styles.kanaLegendNew}>あ</span>
                        <Typography variant="caption">Sem destaque: ainda será estudado ou retomado</Typography>
                      </Box>
                    </>
                  )}
                </Box>
              </Box>
            )}
            <Box as="div" className={styles.storyActions}>
              <JapaneseAudioButton text={lesson.passage.replaceAll('\n', '。')} label="Ouvir áudio" rate={preferences.audioSpeed} />
              <Button variant="ghost" color="gray" size="sm" onClick={() => setShowTranslation((visible) => !visible)}>
                {showTranslation ? 'Ocultar apoio' : 'Ver tradução de apoio'}
              </Button>
            </Box>
            {showTranslation && <Typography variant="caption" className={styles.translation}>{lesson.translation}</Typography>}
            <Box as="div" className={styles.inputNote}>
              <GraduationCap size={18} aria-hidden="true" />
              <Typography variant="caption">Use palavras conhecidas, áudio e situação para construir sentido antes de traduzir.</Typography>
            </Box>
          </Box>

          <Box as="section" className={styles.card} aria-labelledby="vocabulary-title">
            <Box as="div" className={styles.sectionHeading}>
              <Box as="div"><Typography id="vocabulary-title" as="h2" variant="subtitle">Vocabulário em contexto</Typography><Typography variant="caption">Cada palavra aparece em uma frase da lição.</Typography></Box>
            </Box>
            <Box as="div" className={styles.vocabulary}>
              {lesson.vocabulary.map((item) => {
                const isExpanded = expandedVocabularyId === item.id
                const isSavedForReview = courseProgress.savedVocabulary.includes(item.japanese)
                const relatedKanji = (lesson.kanjiFocus ?? []).filter((focus) =>
                  item.japanese.includes(focus.character) || item.example.includes(focus.character),
                )
                const containsKanji = /[\u4e00-\u9fff]/u.test(`${item.japanese}${item.example}`)
                const detailsId = `vocabulary-details-${lesson.id}-${item.id}`

                return (
                  <Box key={item.id} as="article" className={styles.wordRow}>
                    <Box as="div" className={styles.wordMain}>
                      <Typography as="span" lang="ja" size="xl" weight="semibold">{item.japanese}</Typography>
                      <Typography as="span" variant="caption">{item.meaning}</Typography>
                    </Box>
                    <Box as="div" className={styles.wordDefinition}>
                      <Typography as="span" lang="ja" variant="body">{item.example}</Typography>
                      <Typography as="span" variant="caption">Leitura: {item.reading}</Typography>
                    </Box>
                    <Box as="div" className={styles.wordActions}>
                      <JapaneseAudioButton text={item.reading} label={`Ouvir ${item.japanese}`} rate={preferences.audioSpeed} />
                      <Button
                        size="sm"
                        variant="ghost"
                        color="blue"
                        aria-expanded={isExpanded}
                        aria-controls={detailsId}
                        onClick={() => setExpandedVocabularyId(isExpanded ? null : item.id)}
                        endIcon={isExpanded ? <ChevronUp size={14} aria-hidden="true" /> : <ChevronDown size={14} aria-hidden="true" />}
                      >
                        {isExpanded ? 'Fechar detalhes' : 'Estudar palavra'}
                      </Button>
                    </Box>
                    {isExpanded && (
                      <Box as="div" id={detailsId} role="region" aria-label={`Detalhes de ${item.japanese}`} className={styles.wordDetails}>
                        <Box as="div" className={styles.wordDetailsHeading}>
                          <Typography as="h3" variant="label">Entenda esta palavra</Typography>
                          <Typography variant="caption">Leitura, sentido e uso apresentados nesta etapa.</Typography>
                        </Box>
                        <Box as="div" className={styles.wordDetailsGrid}>
                          <Box as="div" className={styles.wordDetailsBlock}>
                            <Typography variant="caption">Leitura em kana</Typography>
                            <Typography as="p" lang="ja" variant="subtitle">{item.reading}</Typography>
                          </Box>
                          <Box as="div" className={styles.wordDetailsBlock}>
                            <Typography variant="caption">Significado neste contexto</Typography>
                            <Typography as="p" variant="body">{item.meaning}</Typography>
                          </Box>
                        </Box>
                        <Box as="div" className={styles.wordContextExample}>
                          <Box as="div">
                            <Typography variant="caption">Exemplo da lição</Typography>
                            <Typography as="p" lang="ja" variant="body">{item.example}</Typography>
                          </Box>
                          <JapaneseAudioButton text={item.example} label="Ouvir frase de exemplo" rate={preferences.audioSpeed} />
                        </Box>
                        {relatedKanji.length > 0 ? (
                          <Box as="div" className={styles.wordKanjiNotes}>
                            {relatedKanji.map((focus) => (
                              <Box key={focus.character} as="div" className={styles.wordKanjiNote}>
                                <Box as="div" className={styles.wordKanjiHeading}>
                                  <Typography as="span" lang="ja" className={styles.wordKanjiCharacter}>{focus.character}</Typography>
                                  <Box as="div">
                                    <Typography variant="label">{focus.meaning}</Typography>
                                    <Typography variant="caption">Leituras abordadas: {focus.reading}</Typography>
                                  </Box>
                                </Box>
                                <Typography as="p" lang="ja" variant="body">{focus.contextExample}</Typography>
                                <Typography variant="caption">Componentes / forma: {focus.components.join(' · ')}</Typography>
                                <Typography variant="caption">Mnemônico: {focus.mnemonic}</Typography>
                              </Box>
                            ))}
                          </Box>
                        ) : (
                          <Typography variant="caption">
                            {containsKanji
                              ? 'Há kanji nesta forma, mas esta lição ainda não tem uma nota de componentes para ele.'
                              : 'Nesta frase, a palavra aparece em kana. Use a leitura e o contexto; ainda não há um kanji associado a esta etapa.'}
                          </Typography>
                        )}
                        <Box as="div" className={styles.wordReviewAction}>
                          {isSavedForReview ? (
                            <Callout tone="success" title="Salvo para revisão espaçada">
                              O vocábulo está elegível para entrar na fila do SRS. O limite diário pode distribuir a entrada dos cartões ao longo dos próximos dias.
                            </Callout>
                          ) : (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                startIcon={<BookmarkPlus size={16} aria-hidden="true" />}
                                onClick={() => saveVocabularyForReview(item.japanese)}
                              >
                                Salvar para revisão SRS
                              </Button>
                              <Typography variant="caption">A palavra ficará elegível para revisões de significado e leitura; o formato de resposta segue o cartão cadastrado. Novos itens respeitam o limite diário do SRS.</Typography>
                            </>
                          )}
                          {isSavedForReview && <BookmarkCheck size={16} aria-hidden="true" className={styles.savedIcon} />}
                        </Box>
                      </Box>
                    )}
                  </Box>
                )
              })}
            </Box>
          </Box>

          <Box as="section" className={styles.card} aria-labelledby="comprehension-title">
            <Box as="div" className={styles.recallHeading}><Tag size="sm" color="blue">Recordação ativa</Tag><Typography variant="caption">Responda sobre o que acabou de ler ou ouvir.</Typography></Box>
            <Typography id="comprehension-title" as="h2" variant="subtitle">{lesson.recallQuestion}</Typography>
            <Box as="div" className={styles.options} role="group" aria-label="Respostas possíveis">
              {lesson.recallOptions.map((option) => {
                const selected = answer === option.id
                const correctOption = option.id === lesson.recallAnswer
                return (
                  <Button
                    key={option.id}
                    variant={selected ? 'solid' : 'outline'}
                    color={answer !== null && correctOption ? 'green' : selected && !correctOption ? 'red' : 'blue'}
                    aria-pressed={selected}
                    disabled={answer !== null}
                    onClick={() => setAnswer(option.id)}
                  >
                    {option.label}
                  </Button>
                )
              })}
            </Box>
            {answer !== null && (
              <Box as="div" className={styles.recallFeedback}>
                <Callout tone={isCorrect ? 'success' : 'danger'} role="status" title={isCorrect ? 'Boa compreensão' : 'Vamos observar a frase de novo'}>
                  {lesson.recallExplanation}
                </Callout>
                {!isCorrect && <Button variant="outline" onClick={() => setAnswer(null)}>Tentar novamente</Button>}
              </Box>
            )}
          </Box>
        </Box>

        <Box as="div" className={styles.rightColumn}>
          <Box as="section" className={styles.card} aria-labelledby="grammar-title">
            <Box as="div" className={styles.sectionHeading}>
              <Box as="div"><Tag size="sm" color="blue">Gramática em contexto</Tag><Typography id="grammar-title" as="h2" variant="subtitle">{lesson.grammarPattern}</Typography></Box>
            </Box>
            <Typography variant="body">{lesson.grammarExplanation}</Typography>
            <Box as="div" className={styles.grammarExamples}>
              {lesson.grammarExamples.map((example) => {
                const sentenceId = japaneseCourseSentenceId(lesson.id, example.japanese)
                const isSavedForReview = courseProgress.savedSentenceIds.includes(sentenceId)
                return (
                  <Box key={sentenceId} as="div" className={styles.example}>
                    <Box as="div"><Typography as="p" lang="ja" variant="body">{example.japanese}</Typography><Typography variant="caption">{example.portuguese}</Typography></Box>
                    <Box as="div" className={styles.grammarExampleActions}>
                      <JapaneseAudioButton text={example.japanese} label="Ouvir exemplo" rate={preferences.audioSpeed} />
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={isSavedForReview}
                        startIcon={isSavedForReview ? <BookmarkCheck size={16} aria-hidden="true" /> : <BookmarkPlus size={16} aria-hidden="true" />}
                        onClick={() => saveSentenceForReview(sentenceId)}
                      >
                        {isSavedForReview ? 'Salva para revisão' : 'Salvar frase no SRS'}
                      </Button>
                    </Box>
                  </Box>
                )
              })}
              <Typography variant="caption">Frases salvas entram como recordação do sentido; até uma frase nova por dia.</Typography>
            </Box>
          </Box>

          <Box as="section" className={styles.card} aria-labelledby="production-title">
            <Box as="div" className={styles.recallHeading}><Tag size="sm" color="blue">Agora é sua vez</Tag><Typography variant="caption">Escreva primeiro; confira o exemplo depois.</Typography></Box>
            <Typography id="production-title" as="h2" variant="subtitle">{lesson.productionPrompt}</Typography>
            <Textarea
              label="Sua resposta em japonês"
              value={production}
              onChange={(event) => saveProduction(event.target.value)}
              placeholder="Escreva sua tentativa em japonês"
              rows={3}
              maxLength={300}
              fullWidth
              lang="ja"
            />
            <Box as="ul" className={styles.criteria}>
              {lesson.productionCriteria.map((criterion) => <li key={criterion}>{criterion}</li>)}
            </Box>
            <Button variant="outline" size="sm" disabled={!production.trim()} onClick={() => setShowProductionModel(true)}>
              {showProductionModel ? 'Exemplo exibido' : 'Comparar com um exemplo'}
            </Button>
            {showProductionModel && (
              <Callout tone="info" title="Uma resposta possível">
                <Typography as="span" lang="ja">{lesson.productionModel}</Typography>
                <Typography as="span" variant="caption"> Compare a estrutura e adapte as informações à sua resposta.</Typography>
              </Callout>
            )}
          </Box>

          <Box as="section" className={styles.card} aria-labelledby="speaking-title">
            <Tag size="sm" color="gray">Fala e pronúncia</Tag>
            <Typography id="speaking-title" as="h2" variant="subtitle">Pratique em voz alta</Typography>
            <Typography variant="body">{lesson.speakingPrompt}</Typography>
            <Box as="div" className={styles.example}>
              <Typography as="p" lang="ja" variant="body">{lesson.speakingExample}</Typography>
              <JapaneseAudioButton text={lesson.speakingExample} label="Ouvir modelo" rate={preferences.audioSpeed} />
            </Box>
          </Box>

          {lesson.kanjiFocus && lesson.kanjiFocus.length > 0 && (
            <Box as="section" className={styles.card} aria-label="Kanji em contexto">
              <Tag size="sm" color="blue">Kanji · componentes · contexto</Tag>
              {lesson.kanjiFocus.map((focus) => (
                <Box key={focus.character} as="div" className={styles.kanjiFocus}>
                  <Box as="div" className={styles.kanjiHeading}>
                    <Typography as="span" lang="ja" className={styles.kanjiCharacter}>{focus.character}</Typography>
                    <Box as="div"><Typography variant="label">{focus.meaning}</Typography><Typography variant="caption">Leitura nesta palavra: {focus.reading}</Typography></Box>
                  </Box>
                  <Typography as="p" lang="ja" variant="body">{focus.contextExample}</Typography>
                  <Typography variant="caption">Componentes / forma: {focus.components.join(' · ')}</Typography>
                  <Callout tone="info" title="Mnemônico visual">{focus.mnemonic} A associação ajuda a lembrar; não substitui a leitura da palavra.</Callout>
                </Box>
              ))}
            </Box>
          )}

        </Box>
      </Box>

      {storageWarning && <Callout tone="danger" role="alert">Não foi possível salvar algum progresso neste navegador. Você ainda pode continuar a lição.</Callout>}

      <Box as="footer" className={styles.lessonFooter}>
        <Button variant="ghost" color="gray" onClick={goToCourse}>Ver todas as etapas</Button>
        {isComplete ? (
          <Button endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={continueCourse}>
            {nextStep.kind === 'kana' ? 'Continuar escrita kana' : nextStep.kind === 'lesson' ? 'Continuar para a próxima lição' : nextStep.kind === 'checkpoint' ? 'Fazer checkpoint da unidade' : `Voltar à trilha ${lesson.level}`}
          </Button>
        ) : (
          <Button disabled={!isCorrect} onClick={completeLesson} endIcon={<Check size={16} aria-hidden="true" />}>
            Concluir lição
          </Button>
        )}
      </Box>
    </Box>
  )
}
