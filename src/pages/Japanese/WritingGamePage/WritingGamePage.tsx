import { useRef, useState, type PointerEvent } from 'react'
import { Cat, Check, Dog, Droplets, Eraser, RotateCcw, Sparkles, type LucideIcon } from 'lucide-react'
import { useNavigate } from 'react-router'
import { BackLink, Box, Button, Callout, JapaneseAudioButton, ProgressBar, Tag, Typography } from '../../../components'
import { WRITING_GAME_PROMPTS, type WritingCueId, type WritingGamePrompt } from '../../../modules/japanese/game/writingGame'
import { appendLearningActivity, createActivityEvent } from '../../../modules/japanese/learning/analytics'
import { readJapaneseLearningData, writeJapaneseLearningData } from '../../../modules/japanese/learning/progress'
import { japanesePaths } from '../../../navigation/pages'
import styles from './WritingGamePage.module.css'

const cueIcons: Record<WritingCueId, LucideIcon> = {
  dog: Dog,
  cat: Cat,
  water: Droplets,
}

function CueIllustration({ prompt, thumbnail = false }: { prompt: WritingGamePrompt; thumbnail?: boolean }) {
  const Icon = cueIcons[prompt.cue]
  return (
    <span
      className={thumbnail ? styles.cueThumbnail : styles.cueIllustration}
      role="img"
      aria-label={prompt.accessibleDescription}
    >
      <Icon size={thumbnail ? 24 : 76} strokeWidth={1.5} aria-hidden="true" />
    </span>
  )
}

export function WritingGamePage() {
  const navigate = useNavigate()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawingRef = useRef(false)
  const startedAtRef = useRef<number | null>(null)
  const recordedRef = useRef(false)
  const [roundIndex, setRoundIndex] = useState(0)
  const [hasInk, setHasInk] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [showModel, setShowModel] = useState(true)
  const [completed, setCompleted] = useState(false)
  const [rememberedCount, setRememberedCount] = useState(0)
  const [reviewCount, setReviewCount] = useState(0)
  const prompt = WRITING_GAME_PROMPTS[roundIndex]
  const total = WRITING_GAME_PROMPTS.length

  const point = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return null
    const rect = canvas.getBoundingClientRect()
    return {
      context,
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    }
  }

  const beginSession = () => {
    startedAtRef.current ??= Date.now()
  }

  const startDrawing = (event: PointerEvent<HTMLCanvasElement>) => {
    const position = point(event)
    if (!position) return
    beginSession()
    event.currentTarget.setPointerCapture(event.pointerId)
    position.context.beginPath()
    position.context.moveTo(position.x, position.y)
    position.context.lineWidth = 7
    position.context.lineCap = 'round'
    position.context.lineJoin = 'round'
    position.context.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-blue-solid').trim()
    drawingRef.current = true
    setHasInk(true)
  }

  const draw = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return
    const position = point(event)
    if (!position) return
    position.context.lineTo(position.x, position.y)
    position.context.stroke()
  }

  const stopDrawing = () => {
    drawingRef.current = false
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (canvas && context) context.clearRect(0, 0, canvas.width, canvas.height)
    setHasInk(false)
  }

  const finishSession = () => {
    if (!recordedRef.current) {
      const now = new Date()
      startedAtRef.current ??= now.getTime()
      const next = appendLearningActivity(
        readJapaneseLearningData(),
        createActivityEvent({
          skill: 'writing',
          kind: 'writing',
          label: 'Escrita por imagem · vocabulário em japonês',
          durationSeconds: (now.getTime() - startedAtRef.current) / 1000,
        }, now),
      )
      writeJapaneseLearningData(next)
      recordedRef.current = true
    }
    setCompleted(true)
  }

  const rateAnswer = (remembered: boolean) => {
    if (remembered) setRememberedCount((count) => count + 1)
    else setReviewCount((count) => count + 1)

    if (roundIndex + 1 >= total) {
      finishSession()
      return
    }

    clearCanvas()
    setRevealed(false)
    setShowModel(true)
    setRoundIndex((index) => index + 1)
  }

  const restart = () => {
    clearCanvas()
    setRoundIndex(0)
    setRevealed(false)
    setShowModel(true)
    setRememberedCount(0)
    setReviewCount(0)
    setCompleted(false)
    startedAtRef.current = Date.now()
    recordedRef.current = false
  }

  if (completed) {
    return (
      <Box as="div" className={styles.page}>
        <BackLink to={japanesePaths.practice}>Voltar à prática de japonês</BackLink>
        <Box as="section" className={styles.completion}>
          <Box as="div" className={styles.completionIcon} aria-hidden="true"><Check size={28} /></Box>
          <Tag size="sm" color="green">Sessão concluída</Tag>
          <Typography as="h1" variant="display" size="2xl" align="center">Você praticou cada palavra</Typography>
          <Typography variant="body" align="center">
            Na sua autoavaliação, {rememberedCount} de {total} {rememberedCount === 1 ? 'palavra foi' : 'palavras foram'} lembrada{rememberedCount === 1 ? '' : 's'} antes de revelar a resposta.
            {reviewCount > 0 && ` ${reviewCount} ${reviewCount === 1 ? 'palavra ficou' : 'palavras ficaram'} para revisar.`}
          </Typography>
          <Box as="div" className={styles.completionActions}>
            <Button startIcon={<RotateCcw size={16} aria-hidden="true" />} onClick={restart}>Jogar novamente</Button>
            <Button variant="outline" onClick={() => navigate(japanesePaths.practice)}>Voltar à prática</Button>
          </Box>
        </Box>
      </Box>
    )
  }

  return (
    <Box as="div" className={styles.page}>
      <BackLink to={japanesePaths.practice}>Voltar à prática de japonês</BackLink>

      <Box as="header" className={styles.header}>
        <Box as="div" className={styles.heading}>
          <Tag size="sm" color="blue">Escrita · recordação ativa</Tag>
          <Typography as="h1" variant="display" size="2xl">Escreva pela imagem</Typography>
          <Typography variant="body">Observe a ilustração, escreva a palavra em japonês e só então revele a resposta.</Typography>
        </Box>
        <Box as="div" className={styles.progressBlock}>
          <ProgressBar
            value={roundIndex + 1}
            max={total}
            label={`Desafio ${roundIndex + 1} de ${total}`}
            showPercentage
          />
          <Typography variant="caption">Prática de vocabulário e escrita em hiragana.</Typography>
        </Box>
      </Box>

      <Box as="div" className={styles.workspace}>
        <Box as="aside" className={styles.wordRail} aria-label="Ilustrações desta sessão">
          <Box as="div" className={styles.sectionHeading}>
            <Typography as="h2" variant="subtitle">Dicas visuais</Typography>
            <Tag size="sm" color="gray">N5</Tag>
          </Box>
          {WRITING_GAME_PROMPTS.map((item, index) => {
            const isCurrent = roundIndex === index
            const isDone = roundIndex > index
            return (
              <Box as="div" key={item.id} className={styles.wordItem} data-current={isCurrent || undefined} data-done={isDone || undefined}>
                <CueIllustration prompt={item} thumbnail />
                <span className={styles.wordStatus} aria-label={isDone ? 'Desafio concluído' : isCurrent ? 'Desafio atual' : 'Próximo desafio'}>
                  {isDone ? <Check size={14} aria-hidden="true" /> : `${index + 1}`}
                </span>
              </Box>
            )
          })}
          <Callout tone="info" title="Tente lembrar primeiro">
            Use o que reconhece na imagem. Romaji e tradução não aparecem como pista.
          </Callout>
        </Box>

        <Box as="section" className={styles.mainPanel} aria-labelledby="picture-prompt-title">
          <Box as="div" className={styles.cueCard}>
            <Tag size="sm" color="blue">Desafio {roundIndex + 1}</Tag>
            <CueIllustration prompt={prompt} />
            <Typography as="h2" id="picture-prompt-title" variant="subtitle" align="center">
              Como se escreve esta palavra em japonês?
            </Typography>
            <Typography variant="caption" align="center">Escreva a resposta em hiragana no quadro.</Typography>
          </Box>

          <Box as="div" className={styles.practiceHeading}>
            <Box as="div">
              <Typography as="h2" variant="subtitle">Sua tentativa</Typography>
              <Typography variant="caption">
                {revealed ? 'Compare o que escreveu com a resposta e pratique os traços.' : 'A resposta fica escondida até você tentar.'}
              </Typography>
            </Box>
            {revealed && (
              <Button
                size="sm"
                variant="outline"
                startIcon={<Sparkles size={16} aria-hidden="true" />}
                aria-pressed={showModel}
                onClick={() => setShowModel((visible) => !visible)}
              >
                {showModel ? 'Ocultar modelo' : 'Mostrar modelo'}
              </Button>
            )}
          </Box>

          <Box as="div" className={styles.traceBoard}>
            <div className={styles.gridLines} aria-hidden="true" />
            {revealed ? (
              <span lang="ja" aria-hidden="true" className={styles.traceGuide} data-visible={showModel || undefined}>{prompt.reading}</span>
            ) : (
              <span className={styles.traceHint} aria-hidden="true">書く</span>
            )}
            <canvas
              ref={canvasRef}
              className={styles.traceCanvas}
              width={640}
              height={400}
              role="img"
              aria-label={`Quadro para escrever em hiragana a palavra representada por ${prompt.accessibleDescription}`}
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
            />
          </Box>

          <Box as="div" className={styles.boardActions}>
            <Typography variant="caption">
              {revealed ? 'A comparação é sua. O jogo não avalia os traços.' : 'Use o mouse, o toque ou pratique no papel.'}
            </Typography>
            <Button variant="ghost" color="gray" size="sm" startIcon={<Eraser size={16} aria-hidden="true" />} onClick={clearCanvas}>Limpar</Button>
          </Box>

          {!revealed ? (
            <Box as="div" className={styles.checkActions}>
              <Button
                variant="outline"
                onClick={() => { beginSession(); setRevealed(true) }}
              >
                Tentei no papel
              </Button>
              <Button disabled={!hasInk} onClick={() => setRevealed(true)}>
                Revelar resposta
              </Button>
            </Box>
          ) : (
            <>
              <Box as="div" className={styles.answerReveal} aria-live="polite">
                <Box as="div" className={styles.answerText}>
                  <Typography variant="label">RESPOSTA</Typography>
                  <Typography as="p" lang="ja" className={styles.answerReading}>{prompt.reading}</Typography>
                  <Typography variant="body"><span lang="ja" className={styles.kanjiInline}>{prompt.kanji}</span> · {prompt.meaning}</Typography>
                </Box>
                <JapaneseAudioButton text={prompt.reading} label="Ouvir palavra" />
                <Box as="div" className={styles.example}>
                  <Typography variant="caption">Exemplo em contexto</Typography>
                  <Typography as="p" lang="ja" variant="subtitle">{prompt.example}</Typography>
                  <Typography variant="caption">{prompt.exampleMeaning}</Typography>
                  <JapaneseAudioButton text={prompt.example} label="Ouvir frase" />
                </Box>
              </Box>
              <Callout tone="info" title="Como foi sua recordação?">
                Esta avaliação é sua. O jogo não reconhece a caligrafia nem compara os traços automaticamente.
              </Callout>
              <Box as="div" className={styles.checkActions}>
                <Button variant="outline" color="gray" onClick={() => rateAnswer(false)}>Preciso revisar</Button>
                <Button onClick={() => rateAnswer(true)} startIcon={<Check size={16} aria-hidden="true" />}>Lembrei e escrevi</Button>
              </Box>
            </>
          )}

          <Box as="div" className={styles.characterRail} role="list" aria-label="Progresso dos desafios">
            {WRITING_GAME_PROMPTS.map((item, index) => (
              <Box
                as="div"
                key={item.id}
                className={styles.characterTile}
                data-current={index === roundIndex || undefined}
                data-done={index < roundIndex || undefined}
                role="listitem"
                aria-current={index === roundIndex ? 'step' : undefined}
                aria-label={`Desafio ${index + 1}, ${index < roundIndex ? 'concluído' : index === roundIndex ? 'atual' : 'próximo'}`}
              >
                {index < roundIndex ? <Check size={17} aria-hidden="true" /> : <span>{index + 1}</span>}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
