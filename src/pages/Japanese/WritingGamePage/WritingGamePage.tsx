import { useRef, useState, type PointerEvent } from 'react'
import { Check, Eraser, RotateCcw, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router'
import { BackLink, Box, Button, Callout, JapaneseAudioButton, ProgressBar, Tag, Typography } from '../../../components'
import { WRITING_GAME_ROUNDS, WRITING_GAME_WORDS } from '../../../modules/japanese/game/writingGame'
import { appendLearningActivity, createActivityEvent } from '../../../modules/japanese/learning/analytics'
import { readJapaneseLearningData, writeJapaneseLearningData } from '../../../modules/japanese/learning/progress'
import { japanesePaths } from '../../../navigation/pages'
import styles from './WritingGamePage.module.css'

export function WritingGamePage() {
  const navigate = useNavigate()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawingRef = useRef(false)
  const startedAtRef = useRef<number | null>(null)
  const recordedRef = useRef(false)
  const [roundIndex, setRoundIndex] = useState(0)
  const [hasInk, setHasInk] = useState(false)
  const [practicedOnPaper, setPracticedOnPaper] = useState(false)
  const [checked, setChecked] = useState(false)
  const [showModel, setShowModel] = useState(true)
  const [completed, setCompleted] = useState(false)
  const round = WRITING_GAME_ROUNDS[roundIndex]
  const total = WRITING_GAME_ROUNDS.length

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
    setChecked(false)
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
    setPracticedOnPaper(false)
    setChecked(false)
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
          label: 'Jogo de escrita guiada · kana em contexto',
          durationSeconds: (now.getTime() - startedAtRef.current) / 1000,
        }, now),
      )
      writeJapaneseLearningData(next)
      recordedRef.current = true
    }
    setCompleted(true)
  }

  const confirmSelfCheck = () => {
    if (roundIndex + 1 >= total) {
      finishSession()
      return
    }
    clearCanvas()
    setRoundIndex((index) => index + 1)
  }

  const restart = () => {
    clearCanvas()
    setRoundIndex(0)
    setShowModel(true)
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
          <Typography as="h1" variant="display" size="2xl" align="center">Você praticou cada caractere</Typography>
          <Typography variant="body" align="center">
            A atividade foi registrada como prática de escrita. Continue revendo as formas e usando as palavras em frases.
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
          <Tag size="sm" color="blue">Escrita · hiragana em contexto</Tag>
          <Typography as="h1" variant="display" size="2xl">Jogo de escrita guiada</Typography>
          <Typography variant="body">Ouça a palavra, pratique cada kana e acompanhe uma forma de cada vez.</Typography>
        </Box>
        <Box as="div" className={styles.progressBlock}>
          <ProgressBar
            value={roundIndex + 1}
            max={total}
            label={`Caractere ${roundIndex + 1} de ${total}`}
            showPercentage
          />
          <Typography variant="caption">Uma sessão curta com palavras do corpo.</Typography>
        </Box>
      </Box>

      <Box as="div" className={styles.workspace}>
        <Box as="aside" className={styles.wordRail} aria-label="Palavras desta sessão">
          <Box as="div" className={styles.sectionHeading}>
            <Typography as="h2" variant="subtitle">Palavras</Typography>
            <Tag size="sm" color="gray">N5</Tag>
          </Box>
          {WRITING_GAME_WORDS.map((word) => {
            const item = WRITING_GAME_ROUNDS.find((candidate) => candidate.word.id === word.id)
            if (!item) return null
            const wordRounds = WRITING_GAME_ROUNDS.filter((candidate) => candidate.word.id === word.id)
            const firstRound = WRITING_GAME_ROUNDS.findIndex((candidate) => candidate.word.id === item.word.id)
            const isCurrent = round.word.id === word.id
            const isDone = roundIndex >= firstRound + wordRounds.length
            return (
              <Box as="div" key={word.id} className={styles.wordItem} data-current={isCurrent || undefined} data-done={isDone || undefined}>
                <Box as="div" className={styles.wordItemTop}>
                  <Typography as="span" lang="ja" className={styles.railReading}>{word.reading}</Typography>
                  <span className={styles.wordStatus} aria-label={isDone ? 'Palavra praticada' : isCurrent ? 'Palavra atual' : 'Próxima palavra'}>
                    {isDone ? <Check size={14} aria-hidden="true" /> : `${wordRounds.length} kana`}
                  </span>
                </Box>
                <Typography variant="caption"><span lang="ja">{word.kanji}</span> · {word.meaning}</Typography>
              </Box>
            )
          })}
          <Callout tone="info" title="Aprenda em contexto">
            A forma aparece dentro de uma palavra e de uma frase curta, sem depender de romaji.
          </Callout>
        </Box>

        <Box as="section" className={styles.mainPanel} aria-labelledby="current-word-title">
          <Box as="div" className={styles.wordContext}>
            <Box as="div" className={styles.contextText}>
              <Typography variant="label">PALAVRA {WRITING_GAME_WORDS.findIndex((word) => word.id === round.word.id) + 1} DE {WRITING_GAME_WORDS.length}</Typography>
              <Typography as="h2" id="current-word-title" lang="ja" className={styles.currentReading}>{round.word.reading}</Typography>
              <Typography variant="body"><span lang="ja" className={styles.kanjiInline}>{round.word.kanji}</span> · {round.word.meaning}</Typography>
            </Box>
            <JapaneseAudioButton text={round.word.reading} label="Ouvir palavra" />
            <Box as="div" className={styles.example}>
              <Typography variant="caption">Exemplo em contexto</Typography>
              <Typography as="p" lang="ja" variant="subtitle">{round.word.example}</Typography>
              <Typography variant="caption">{round.word.exampleMeaning}</Typography>
              <JapaneseAudioButton text={round.word.example} label="Ouvir frase" />
            </Box>
          </Box>

          <Box as="div" className={styles.practiceHeading}>
            <Box as="div">
              <Typography as="h2" variant="subtitle">Escreva <span lang="ja">{round.character}</span></Typography>
              <Typography variant="caption">Trace sobre o guia ou pratique no papel.</Typography>
            </Box>
            <Button
              size="sm"
              variant="outline"
              startIcon={<Sparkles size={16} aria-hidden="true" />}
              aria-pressed={showModel}
              onClick={() => setShowModel((visible) => !visible)}
            >
              {showModel ? 'Ocultar modelo' : 'Mostrar modelo'}
            </Button>
          </Box>

          <Box as="div" className={styles.traceBoard}>
            <div className={styles.gridLines} aria-hidden="true" />
            <span lang="ja" aria-hidden="true" className={styles.traceGuide} data-visible={showModel || undefined}>{round.character}</span>
            <canvas
              ref={canvasRef}
              className={styles.traceCanvas}
              width={640}
              height={400}
              role="img"
              aria-label={`Área de escrita para traçar o hiragana ${round.character}`}
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
            />
          </Box>

          <Box as="div" className={styles.boardActions}>
            <Typography variant="caption">Use o traço como prática. A comparação é feita por você.</Typography>
            <Button variant="ghost" color="gray" size="sm" startIcon={<Eraser size={16} aria-hidden="true" />} onClick={clearCanvas}>Limpar</Button>
          </Box>

          {!checked ? (
            <Box as="div" className={styles.checkActions}>
              <Button
                variant="outline"
                onClick={() => { beginSession(); setPracticedOnPaper(true); setChecked(true) }}
              >
                Pratiquei no papel
              </Button>
              <Button disabled={!hasInk && !practicedOnPaper} onClick={() => setChecked(true)}>
                Conferir minha prática
              </Button>
            </Box>
          ) : (
            <Box as="div" className={styles.selfCheck}>
              <Callout tone="info" title="Compare com o modelo">
                O jogo não avalia a ordem nem a precisão dos traços. Escolha como quer seguir.
              </Callout>
              <Box as="div" className={styles.checkActions}>
                <Button variant="outline" color="gray" onClick={clearCanvas} startIcon={<RotateCcw size={16} aria-hidden="true" />}>
                  Tentar de novo
                </Button>
                <Button onClick={confirmSelfCheck} startIcon={<Check size={16} aria-hidden="true" />}>
                  Consegui escrever
                </Button>
              </Box>
            </Box>
          )}

          <Box as="div" className={styles.characterRail} role="list" aria-label="Caracteres desta sessão">
            {WRITING_GAME_ROUNDS.map((item, index) => (
              <Box
                as="div"
                key={item.id}
                className={styles.characterTile}
                data-current={index === roundIndex || undefined}
                data-done={index < roundIndex || undefined}
                role="listitem"
                aria-current={index === roundIndex ? 'step' : undefined}
                aria-label={`${item.character}, ${index < roundIndex ? 'concluído' : index === roundIndex ? 'atual' : 'próximo'}`}
              >
                {index < roundIndex ? <Check size={17} aria-hidden="true" /> : <span lang="ja">{item.character}</span>}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

