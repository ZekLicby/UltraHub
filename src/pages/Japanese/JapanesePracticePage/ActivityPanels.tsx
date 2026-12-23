import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ActionCard, Box, Button, Callout, Input, JapaneseAudioButton, Tag, Textarea, Typography } from '../../../components'
import { HIRAGANA_GROUPS } from '../../../modules/japanese/data/hiragana'
import { appendLearningActivity, createActivityEvent } from '../../../modules/japanese/learning/analytics'
import { readJapaneseLearningData, writeJapaneseLearningData } from '../../../modules/japanese/learning/progress'
import { shuffle } from '../../../utils/shuffle'
import { japanesePaths } from '../../../navigation/pages'
import styles from './ActivityPanels.module.css'

interface KanaItem {
  char: string
  reading: string
}

type KanaScript = 'hiragana' | 'katakana'
type KanaStage = 'basic' | 'voiced' | 'combinations'

const useActivityStartedAt = () => {
  const activityStartedAtRef = useRef(0)
  useEffect(() => {
    activityStartedAtRef.current = Date.now()
  }, [])
  return activityStartedAtRef
}

const basicGroupIds = new Set(['V', 'K', 'S', 'T', 'N', 'H', 'M', 'Y', 'R', 'W', 'NF'])
const voicedGroupIds = new Set(['G', 'Z', 'D', 'B', 'P'])
const fromGroups = (groupIds: ReadonlySet<string>): KanaItem[] =>
  HIRAGANA_GROUPS
    .filter((group) => groupIds.has(group.id))
    .flatMap((group) => group.chars.map(({ char, romaji }) => ({ char, reading: romaji })))

const basicHiragana = fromGroups(basicGroupIds)
const voicedHiragana = fromGroups(voicedGroupIds)
const yoon: KanaItem[] = [
  ['きゃ', 'kya'], ['きゅ', 'kyu'], ['きょ', 'kyo'],
  ['しゃ', 'sha'], ['しゅ', 'shu'], ['しょ', 'sho'],
  ['ちゃ', 'cha'], ['ちゅ', 'chu'], ['ちょ', 'cho'],
  ['にゃ', 'nya'], ['にゅ', 'nyu'], ['にょ', 'nyo'],
  ['ひゃ', 'hya'], ['ひゅ', 'hyu'], ['ひょ', 'hyo'],
  ['みゃ', 'mya'], ['みゅ', 'myu'], ['みょ', 'myo'],
  ['りゃ', 'rya'], ['りゅ', 'ryu'], ['りょ', 'ryo'],
  ['ぎゃ', 'gya'], ['ぎゅ', 'gyu'], ['ぎょ', 'gyo'],
  ['じゃ', 'ja'], ['じゅ', 'ju'], ['じょ', 'jo'],
  ['びゃ', 'bya'], ['びゅ', 'byu'], ['びょ', 'byo'],
  ['ぴゃ', 'pya'], ['ぴゅ', 'pyu'], ['ぴょ', 'pyo'],
].map(([char, reading]) => ({ char, reading }))

const toKatakana = (text: string) => [...text]
  .map((char) => String.fromCharCode(char.charCodeAt(0) + 0x60))
  .join('')

const katakanaYoon = yoon.map(({ char, reading }) => ({ char: toKatakana(char), reading }))
const katakanaForeignSounds: KanaItem[] = [
  { char: 'ウィ', reading: 'wi' }, { char: 'ウェ', reading: 'we' }, { char: 'ウォ', reading: 'wo' },
  { char: 'シェ', reading: 'she' }, { char: 'ジェ', reading: 'je' }, { char: 'チェ', reading: 'che' },
  { char: 'ティ', reading: 'ti' }, { char: 'ディ', reading: 'di' },
  { char: 'ファ', reading: 'fa' }, { char: 'フィ', reading: 'fi' }, { char: 'フェ', reading: 'fe' }, { char: 'フォ', reading: 'fo' },
  { char: 'ヴァ', reading: 'va' }, { char: 'ヴィ', reading: 'vi' }, { char: 'ヴ', reading: 'vu' },
]

const getKanaStageItems = (script: KanaScript, stage: KanaStage): KanaItem[] => {
  const hiragana = stage === 'basic' ? basicHiragana : stage === 'voiced' ? voicedHiragana : yoon
  if (script === 'hiragana') return hiragana
  if (stage === 'combinations') return [...katakanaYoon, ...katakanaForeignSounds]
  return hiragana.map(({ char, reading }) => ({ char: toKatakana(char), reading }))
}

const recordPractice = (
  skill: 'kana' | 'reading' | 'listening' | 'pronunciation' | 'conversation' | 'writing',
  kind: 'kana' | 'kanji' | 'dictation' | 'shadowing' | 'roleplay' | 'writing',
  label: string,
  startedAt: number,
  correct?: boolean,
) => {
  const now = new Date()
  const next = appendLearningActivity(
    readJapaneseLearningData(),
    createActivityEvent({ skill, kind, label, durationSeconds: (now.getTime() - startedAt) / 1000, correct }, now),
  )
  return writeJapaneseLearningData(next)
}

const newKanaRound = (items: KanaItem[]) => {
  const target = items[Math.floor(Math.random() * items.length)]
  const distractors = shuffle(items.filter((item) => item.char !== target.char)).slice(0, 3)
  return { target, options: shuffle([target, ...distractors]) }
}

export function TracePad({ target, label }: { target: string; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)

  const point = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const rect = canvas.getBoundingClientRect()
    return {
      context,
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    }
  }

  const startDrawing = (event: PointerEvent<HTMLCanvasElement>) => {
    const position = point(event)
    if (!position) return
    event.currentTarget.setPointerCapture(event.pointerId)
    position.context.beginPath()
    position.context.moveTo(position.x, position.y)
    position.context.lineWidth = 5
    position.context.lineCap = 'round'
    position.context.lineJoin = 'round'
    position.context.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-blue-solid').trim()
    drawing.current = true
  }

  const draw = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return
    const position = point(event)
    if (!position) return
    position.context.lineTo(position.x, position.y)
    position.context.stroke()
  }

  const stopDrawing = () => {
    drawing.current = false
  }

  const clear = () => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (canvas && context) context.clearRect(0, 0, canvas.width, canvas.height)
  }

  return (
    <Box as="div" className={styles.traceSection}>
      <Box as="div" className={styles.traceHeading}>
        <Typography variant="label">Pratique de escrita</Typography>
        <Button variant="ghost" color="gray" size="sm" onClick={clear}>Limpar</Button>
      </Box>
      <Box as="div" className={styles.traceBoard}>
        <span lang="ja" aria-hidden="true" className={styles.traceGuide}>{target}</span>
        <canvas
          ref={canvasRef}
          className={styles.traceCanvas}
          width={360}
          height={220}
          aria-label={label}
          onPointerDown={startDrawing}
          onPointerMove={draw}
          onPointerUp={stopDrawing}
          onPointerCancel={stopDrawing}
        />
      </Box>
      <Typography variant="caption">Risque sobre o modelo e compare a direção dos traços. A escrita não é avaliada automaticamente.</Typography>
    </Box>
  )
}

export function KanaPanel({ compact = false }: { compact?: boolean }) {
  const [script, setScript] = useState<KanaScript>('hiragana')
  const [stage, setStage] = useState<KanaStage>('basic')
  const source = getKanaStageItems(script, stage)
  const [round, setRound] = useState(() => newKanaRound(getKanaStageItems('hiragana', 'basic')))
  const [answer, setAnswer] = useState<string | null>(null)
  const [typedAnswer, setTypedAnswer] = useState('')
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0)
  const [responseMode, setResponseMode] = useState<'recognize' | 'write'>('recognize')
  const startedAtRef = useActivityStartedAt()

  const resetRound = (nextSource: KanaItem[]) => {
    setRound(newKanaRound(nextSource))
    setAnswer(null)
    setTypedAnswer('')
    setConsecutiveCorrect(0)
    setResponseMode('recognize')
    startedAtRef.current = Date.now()
  }

  const changeScript = (next: KanaScript) => {
    setScript(next)
    resetRound(getKanaStageItems(next, stage))
  }

  const changeStage = (next: KanaStage) => {
    setStage(next)
    resetRound(getKanaStageItems(script, next))
  }

  const choose = (char: string) => {
    if (answer !== null) return
    setAnswer(char)
    const correct = char === round.target.char
    setConsecutiveCorrect((count) => correct ? count + 1 : 0)
    recordPractice('kana', 'kana', `${responseMode === 'write' ? 'Produção' : 'Reconhecimento'} de ${script}`, startedAtRef.current, correct)
  }

  const nextRound = () => {
    setRound(newKanaRound(source))
    setAnswer(null)
    setTypedAnswer('')
    setResponseMode(consecutiveCorrect >= 3 ? 'write' : 'recognize')
    startedAtRef.current = Date.now()
  }

  return (
    <Box as="div" className={[styles.activityPanel, compact ? styles.compact : ''].filter(Boolean).join(' ')}>
      {!compact ? (
        <Box as="div" className={styles.panelHeading}>
          <Box as="div">
            <Tag size="sm" color="blue">Kana · áudio e escrita</Tag>
            <Typography as="h2" variant="subtitle">{responseMode === 'write' ? 'Escreva o kana que você ouviu' : 'Qual caractere você ouviu?'}</Typography>
          </Box>
          <Box as="div" className={styles.segmented} role="group" aria-label="Sistema de escrita">
            <Button size="sm" variant={script === 'hiragana' ? 'solid' : 'outline'} aria-pressed={script === 'hiragana'} onClick={() => changeScript('hiragana')}>Hiragana</Button>
            <Button size="sm" variant={script === 'katakana' ? 'solid' : 'outline'} aria-pressed={script === 'katakana'} onClick={() => changeScript('katakana')}>Katakana</Button>
          </Box>
        </Box>
      ) : (
        <Box as="div" className={styles.compactHeading}>
          <Tag size="sm" color="blue">Reconhecimento de kana</Tag>
          <Box as="div" className={styles.segmented} role="group" aria-label="Sistema de escrita">
            <Button size="sm" variant={script === 'hiragana' ? 'solid' : 'outline'} aria-pressed={script === 'hiragana'} onClick={() => changeScript('hiragana')}>ひらがな</Button>
            <Button size="sm" variant={script === 'katakana' ? 'solid' : 'outline'} aria-pressed={script === 'katakana'} onClick={() => changeScript('katakana')}>カタカナ</Button>
          </Box>
        </Box>
      )}
      <Box as="div" className={styles.stageSelector} role="group" aria-label="Etapa de kana">
        <Button size="sm" variant={stage === 'basic' ? 'solid' : 'outline'} aria-pressed={stage === 'basic'} onClick={() => changeStage('basic')}>1 · Básicos</Button>
        <Button size="sm" variant={stage === 'voiced' ? 'solid' : 'outline'} aria-pressed={stage === 'voiced'} onClick={() => changeStage('voiced')}>2 · Marcas ゛゜</Button>
        <Button size="sm" variant={stage === 'combinations' ? 'solid' : 'outline'} aria-pressed={stage === 'combinations'} onClick={() => changeStage('combinations')}>3 · Combinações</Button>
      </Box>
      {stage === 'basic' && (
        <Typography variant="caption">Comece pelas vogais e linhas simples. Ouça, reconheça e trace; avance para as outras etapas quando estiver pronto.</Typography>
      )}
      {stage === 'voiced' && (
        <Typography variant="caption">゛ torna sonoros grupos como か → が; ゜ transforma a linha は em ぱ. Compare o som e a forma em vez de decorar uma tradução.</Typography>
      )}
      {stage === 'combinations' && (
        <Box as="div" className={styles.soundExamples}>
          <Typography variant="caption">
            {script === 'katakana'
              ? 'Esta etapa inclui combinações usadas em palavras estrangeiras.'
              : 'Leia cada combinação como um bloco sonoro, com o pequeno ゃ, ゅ ou ょ.'}
            {' '}Vogais longas e o pequeno っ aparecem dentro de palavras.
          </Typography>
          <Box as="div" className={styles.soundExampleButtons}>
            <JapaneseAudioButton text="コーヒー" label="Ouvir コーヒー, com vogal longa" />
            <JapaneseAudioButton text="がっこう" label="Ouvir がっこう, com pequena pausa" />
          </Box>
        </Box>
      )}
      <Box as="div" className={styles.kanaPrompt}>
        <Typography variant="caption">Ouça o som e recupere a escrita correspondente.</Typography>
        <JapaneseAudioButton text={round.target.char} label="Ouvir caractere" />
      </Box>
      {responseMode === 'recognize' ? (
        <Box as="div" className={styles.kanaOptions} role="group" aria-label="Escolha o caractere ouvido">
          {round.options.map((option) => {
            const correct = option.char === round.target.char
            const selected = option.char === answer
            return (
              <Button
                key={option.char}
                className={styles.kanaChoice}
                variant={selected ? 'solid' : 'outline'}
                color={answer !== null && correct ? 'green' : selected && !correct ? 'red' : 'blue'}
                aria-pressed={selected}
                disabled={answer !== null}
                onClick={() => choose(option.char)}
              >
                <span lang="ja">{option.char}</span>
              </Button>
            )
          })}
        </Box>
      ) : (
        <Box as="form" className={styles.typedAnswer} onSubmit={(event) => { event.preventDefault(); choose(typedAnswer.trim()) }}>
          <Input label="Kana" value={typedAnswer} onChange={(event) => setTypedAnswer(event.target.value)} maxLength={round.target.char.length} lang="ja" autoCapitalize="off" autoComplete="off" fullWidth disabled={answer !== null} />
          <Button type="submit" disabled={!typedAnswer.trim() || answer !== null}>Conferir escrita</Button>
        </Box>
      )}
      {answer !== null && (
        <>
          <Callout tone={answer === round.target.char ? 'success' : 'danger'} role="status">
            {answer === round.target.char
              ? consecutiveCorrect >= 3 ? 'Boa sequência. A próxima etapa pede produção digitada sem opções.' : 'Correto. Agora pratique a escrita.'
              : `O som era ${round.target.char}. Compare o formato e tente traçar.`}
          </Callout>
          <TracePad target={round.target.char} label={`Área para praticar a escrita de ${round.target.char}`} />
          <Button onClick={nextRound}>Próximo caractere</Button>
        </>
      )}
    </Box>
  )
}

export function KanjiPanel() {
  const [answer, setAnswer] = useState<string | null>(null)
  const startedAtRef = useActivityStartedAt()
  const choose = (value: string) => {
    if (answer !== null) return
    setAnswer(value)
    recordPractice('reading', 'kanji', 'Kanji 駅 em contexto', startedAtRef.current, value === 'station')
  }

  return (
    <Box as="div" className={styles.activityPanel}>
      <Tag size="sm" color="orange">Componentes · contexto · mnemônico</Tag>
      <Box as="div" className={styles.kanjiPrompt}>
        <span lang="ja" className={styles.largeCharacter}>駅</span>
        <Box as="div">
          <Typography as="h2" variant="subtitle">駅まで歩きます。</Typography>
          <Typography variant="caption">Leia a frase pelo contexto antes de escolher o significado.</Typography>
          <JapaneseAudioButton text="駅まで歩きます。" label="Ouvir frase" />
        </Box>
      </Box>
      <Box as="div" className={styles.componentMap}>
        <Typography as="span" lang="ja">馬</Typography>
        <Typography as="span" variant="caption">+</Typography>
        <Typography as="span" lang="ja">尺</Typography>
        <Typography as="span" variant="caption">Componentes visuais do caractere</Typography>
      </Box>
      <Callout tone="info" title="Mnemônico visual">
        Imagine o cavalo parando no caminho ao chegar à estação. É um recurso de memória, não a origem histórica do kanji.
      </Callout>
      <Typography variant="label">O que significa 駅?</Typography>
      <Box as="div" className={styles.options} role="group" aria-label="Significado do kanji">
        {[
          { id: 'station', label: 'Estação' },
          { id: 'hospital', label: 'Hospital' },
          { id: 'escola', label: 'Escola' },
        ].map((option) => (
          <Button
            key={option.id}
            variant={answer === option.id ? 'solid' : 'outline'}
            color={answer !== null && option.id === 'station' ? 'green' : answer === option.id ? 'red' : 'blue'}
            aria-pressed={answer === option.id}
            disabled={answer !== null}
            onClick={() => choose(option.id)}
          >
            {option.label}
          </Button>
        ))}
      </Box>
      {answer !== null && <TracePad target="駅" label="Área para praticar a escrita do kanji 駅" />}
      {answer !== null && (
        <Callout tone={answer === 'station' ? 'success' : 'danger'} role="status">
          <span lang="ja">駅（えき）まで歩きます。</span> significa “caminho até a estação”.
        </Callout>
      )}
    </Box>
  )
}

export function ShadowingPanel() {
  const [recording, setRecording] = useState(false)
  const [recordingUrl, setRecordingUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const recorder = useRef<MediaRecorder | null>(null)
  const stream = useRef<MediaStream | null>(null)
  const chunks = useRef<Blob[]>([])
  const startedAtRef = useActivityStartedAt()
  const phrase = '水を飲んで、駅まで歩きます。'

  useEffect(() => () => {
    stream.current?.getTracks().forEach((track) => track.stop())
    if (recordingUrl) URL.revokeObjectURL(recordingUrl)
  }, [recordingUrl])

  const startRecording = async () => {
    setError(null)
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('A gravação de voz não está disponível neste navegador. Você ainda pode ouvir e repetir em voz alta.')
      return
    }
    try {
      const activeStream = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.current = activeStream
      chunks.current = []
      const activeRecorder = new MediaRecorder(activeStream)
      recorder.current = activeRecorder
      activeRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.current.push(event.data)
      }
      activeRecorder.onstop = () => {
        const blob = new Blob(chunks.current, { type: activeRecorder.mimeType || 'audio/webm' })
        if (recordingUrl) URL.revokeObjectURL(recordingUrl)
        setRecordingUrl(URL.createObjectURL(blob))
        activeStream.getTracks().forEach((track) => track.stop())
        stream.current = null
        setRecording(false)
      }
      startedAtRef.current = Date.now()
      activeRecorder.start()
      setRecording(true)
    } catch {
      setError('Não foi possível acessar o microfone. Confira a permissão do navegador e tente novamente.')
    }
  }

  const stopRecording = () => {
    if (recorder.current?.state === 'recording') recorder.current.stop()
  }

  const savePractice = () => {
    recordPractice('pronunciation', 'shadowing', 'Shadowing · frase N5', startedAtRef.current)
  }

  return (
    <Box as="div" className={styles.activityPanel}>
      <Tag size="sm" color="blue">Pronúncia · shadowing</Tag>
      <Typography as="h2" variant="subtitle">Ouça, repita e compare</Typography>
      <Box as="div" className={styles.speechSample}>
        <Typography as="p" lang="ja" variant="subtitle">{phrase}</Typography>
        <JapaneseAudioButton text={phrase} label="Ouvir modelo" />
      </Box>
      <Typography variant="caption">Grave sua repetição e compare manualmente ritmo, pausas e entonação com o modelo.</Typography>
      <Box as="div" className={styles.actions}>
        {!recording ? <Button onClick={startRecording}>{recordingUrl ? 'Gravar novamente' : 'Começar gravação'}</Button> : <Button color="red" onClick={stopRecording}>Parar gravação</Button>}
        {recordingUrl && <Button variant="outline" color="green" onClick={savePractice}>Registrar prática</Button>}
      </Box>
      {recordingUrl && <audio className={styles.audioPlayer} controls src={recordingUrl}>Seu navegador não reproduz este áudio.</audio>}
      {error && <Callout tone="info" role="status">{error}</Callout>}
      <Callout tone="info">A gravação fica apenas nesta sessão do navegador; não é enviada nem recebe nota automática.</Callout>
    </Box>
  )
}

export function RoleplayPanel() {
  const [answer, setAnswer] = useState<string | null>(null)
  const startedAtRef = useActivityStartedAt()
  const choose = (value: string) => {
    if (answer !== null) return
    setAnswer(value)
    recordPractice('conversation', 'roleplay', 'Roleplay guiado · estação', startedAtRef.current, value === 'straight')
  }

  return (
    <Box as="div" className={styles.activityPanel}>
      <Tag size="sm" color="blue">Conversação · N5</Tag>
      <Typography as="h2" variant="subtitle">Perguntando o caminho na estação</Typography>
      <Callout tone="info" title="Simulação guiada">
        Este roteiro offline segue o currículo. Um professor de IA conectado ainda não está disponível no projeto.
      </Callout>
      <Box as="div" className={styles.dialogue}>
        <Box as="div" className={styles.dialogueLine}>
          <Tag size="sm" color="gray">Você</Tag>
          <Typography lang="ja" variant="body">すみません、駅はどこですか。</Typography>
          <JapaneseAudioButton text="すみません、駅はどこですか。" label="Ouvir pergunta" />
        </Box>
        <Box as="div" className={styles.dialogueLine}>
          <Tag size="sm" color="blue">Pessoa local</Tag>
          <Typography variant="body">“A estação é logo ali. O que você responde?”</Typography>
        </Box>
      </Box>
      <Box as="div" className={styles.options} role="group" aria-label="Escolha sua resposta">
        {[
          { id: 'straight', japanese: 'まっすぐ行ってください。', meaning: 'Siga em frente.' },
          { id: 'coffee', japanese: 'コーヒーをください。', meaning: 'Um café, por favor.' },
          { id: 'night', japanese: 'おやすみなさい。', meaning: 'Boa noite.' },
        ].map((option) => (
          <Button
            key={option.id}
            variant={answer === option.id ? 'solid' : 'outline'}
            color={answer !== null && option.id === 'straight' ? 'green' : answer === option.id ? 'red' : 'blue'}
            aria-pressed={answer === option.id}
            disabled={answer !== null}
            onClick={() => choose(option.id)}
          >
            <span lang="ja">{option.japanese}</span><span className={styles.optionMeaning}>{option.meaning}</span>
          </Button>
        ))}
      </Box>
      {answer !== null && (
        <Callout tone={answer === 'straight' ? 'success' : 'danger'} role="status">
          {answer === 'straight' ? 'Boa resposta para pedir uma direção.' : 'Essa frase pertence a outra situação. “まっすぐ行ってください” responde à pergunta sobre o caminho.'}
        </Callout>
      )}
    </Box>
  )
}

const DICTATION_TEXT = '水を飲んで、駅まで歩きます。'

const normalizeJapaneseText = (text: string): string => text.replace(/[。、！!？?\s]/g, '')

export function DictationPanel() {
  const [value, setValue] = useState('')
  const [correct, setCorrect] = useState<boolean | null>(null)
  const startedAtRef = useActivityStartedAt()

  const check = () => {
    if (!value.trim()) return
    const isCorrect = normalizeJapaneseText(value) === normalizeJapaneseText(DICTATION_TEXT)
    setCorrect(isCorrect)
    recordPractice('listening', 'dictation', 'Ditado · água e estação', startedAtRef.current, isCorrect)
  }

  return (
    <Box as="div" className={styles.activityPanel}>
      <Tag size="sm" color="blue">Escuta · ditado</Tag>
      <Typography as="h2" variant="subtitle">Escreva o que ouviu em japonês</Typography>
      <JapaneseAudioButton text={DICTATION_TEXT} label="Ouvir ditado" />
      <Textarea
        label="Sua resposta"
        value={value}
        onChange={(event) => { setValue(event.target.value); setCorrect(null) }}
        placeholder="Digite a frase em japonês"
        rows={3}
        fullWidth
        lang="ja"
      />
      <Box as="div" className={styles.actions}>
        <Button onClick={check} disabled={!value.trim()}>Conferir ditado</Button>
        {correct === true && <Tag size="sm" color="green">Correto</Tag>}
        {correct === false && <Button variant="ghost" color="gray" size="sm" onClick={() => setValue(DICTATION_TEXT)}>Mostrar modelo</Button>}
      </Box>
      {correct !== null && (
        <Callout tone={correct ? 'success' : 'danger'} role="status">
          {correct ? 'A frase está correta.' : `Compare com: ${DICTATION_TEXT}`}
        </Callout>
      )}
    </Box>
  )
}

export function WritingPanel() {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [selfChecks, setSelfChecks] = useState([false, false, false])
  const startedAtRef = useActivityStartedAt()
  const example = '私は朝ごはんを食べて、学校へ行きます。'

  const savePractice = () => {
    if (!value.trim()) return
    setSubmitted(true)
    recordPractice('writing', 'writing', 'Produção escrita · rotina', startedAtRef.current)
  }

  return (
    <Box as="div" className={styles.activityPanel}>
      <Tag size="sm" color="blue">Produção escrita</Tag>
      <Typography as="h2" variant="subtitle">Conecte duas ações com 〜て</Typography>
      <Typography variant="body">Escreva duas frases curtas sobre sua rotina. Tente usar o padrão da lição sem consultar a tradução.</Typography>
      <ActionCard
        title="Jogar: escrita de hiragana"
        to={japanesePaths.writingGame}
        visual={<Typography as="span" lang="ja" size="xl" weight="semibold" color="inherit">あ</Typography>}
      >
        Pratique kana com um guia de traçado, áudio e palavras em contexto.
      </ActionCard>
      <Textarea
        label="Seu texto em japonês"
        value={value}
        onChange={(event) => { setValue(event.target.value); setSubmitted(false) }}
        placeholder="例：朝ごはんを食べて、学校へ行きます。"
        rows={5}
        maxLength={300}
        fullWidth
        lang="ja"
      />
      <Typography variant="caption">{value.length} / 300 caracteres · seu texto permanece nesta tela.</Typography>
      <Box as="div" className={styles.selfChecks}>
        {['Usei partículas para indicar a relação entre as palavras.', 'Conectei ações com a forma て.', 'Li meu texto em voz alta para revisar o ritmo.'].map((label, index) => (
          <label key={label} className={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={selfChecks[index]}
              onChange={() => setSelfChecks((current) => current.map((checked, itemIndex) => itemIndex === index ? !checked : checked))}
            />
            <Typography variant="caption">{label}</Typography>
          </label>
        ))}
      </Box>
      <Box as="div" className={styles.actions}>
        <Button onClick={savePractice} disabled={!value.trim()}>Registrar prática</Button>
        <JapaneseAudioButton text={value || example} label={value ? 'Ouvir meu texto' : 'Ouvir exemplo'} />
      </Box>
      {submitted && (
        <Callout tone="success" role="status" title="Prática registrada">
          Compare sua frase com o exemplo: <span lang="ja">{example}</span>. O registro mede prática e tempo, não uma nota automática de escrita.
        </Callout>
      )}
    </Box>
  )
}
