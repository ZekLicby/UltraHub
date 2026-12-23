import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, LayoutGrid, NotebookPen, RotateCcw, Shuffle, SlidersHorizontal } from 'lucide-react'
import {
  BackLink, Box, Button, Callout, ConfirmDialog, IconButton, Modal,
  Popover, PopoverContent, PopoverTrigger, ProgressBar, Typography,
} from '../../../components'
import credits from '../../../modules/japanese/data/writing/credits.txt?url&no-inline'
import { WRITING_TOPICS, type WritingTopic } from '../../../modules/japanese/data/writingVocabulary'
import {
  mixedTopic,
  nextUnfinishedWord,
  registerWritingSession,
  writingVocabulary,
  type WritingMode,
  type WritingRating,
  type WritingResults,
} from '../../../modules/japanese/game/writingGame'
import { readJapanesePreferences } from '../../../modules/japanese/learning/preferences'
import { japanesePaths } from '../../../navigation/pages'
import { WordPicture } from './WordPicture'
import { WordSheet, type SheetView } from './WordSheet'
import styles from './WritingGamePage.module.css'

interface Session {
  topic: WritingTopic
  mode: WritingMode
}

const initialView: SheetView = { form: 'reading', showGuide: true }

function GuideOptions({ onApply }: { onApply: (change: Partial<SheetView>) => void }) {
  const [open, setOpen] = useState(false)
  const apply = (change: Partial<SheetView>) => {
    onApply(change)
    setOpen(false)
  }
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <IconButton label="Ajustar todos os quadros" title="Ajustar todos os quadros">
          <SlidersHorizontal size={18} />
        </IconButton>
      </PopoverTrigger>
      <PopoverContent className={styles.options} aria-label="Ajustar todos os quadros" collisionPadding={12}>
        <Typography variant="label">Aplicar em todas as palavras</Typography>
        <Button size="sm" variant="ghost" onClick={() => apply({ form: 'reading' })}>Usar kana</Button>
        <Button size="sm" variant="ghost" onClick={() => apply({ form: 'spelling' })}>Usar kanji quando disponível</Button>
        <Button size="sm" variant="ghost" onClick={() => apply({ showGuide: false })}>Ocultar todos os modelos</Button>
        <Button size="sm" variant="ghost" onClick={() => apply({ showGuide: true })}>Mostrar todos os modelos</Button>
      </PopoverContent>
    </Popover>
  )
}

function Topics({ open, onOpenChange, onSelect }: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelect: (topic: WritingTopic) => void
}) {
  return (
    <Modal open={open} onOpenChange={onOpenChange} title="Escolher tema">
      <Typography variant="caption">{writingVocabulary.length} palavras ilustradas em {WRITING_TOPICS.length} temas</Typography>
      <Box as="div" className={styles.topics}>
        {WRITING_TOPICS.map(topic => (
          <Button key={topic.id} variant="ghost" onClick={() => onSelect(topic)}>
            <WordPicture word={topic.words[0]} decorative />
            <span>
              <Typography variant="label" color="text" size="md">{topic.title}</Typography>
              <Typography variant="caption">{topic.words.length} palavras</Typography>
            </span>
          </Button>
        ))}
      </Box>
      <Button variant="soft" fullWidth startIcon={<Shuffle size={16} aria-hidden="true" />} onClick={() => onSelect(mixedTopic())}>
        Misturar temas
      </Button>
    </Modal>
  )
}

function WritingSession({ topic, mode, start }: Session & { start: (session: Session) => void }) {
  const [preferences] = useState(readJapanesePreferences)
  const [startedAt] = useState(Date.now)
  const [dirty, setDirty] = useState(false)
  const [results, setResults] = useState<WritingResults>({})
  const [views, setViews] = useState<Record<string, SheetView>>({})
  const [saved, setSaved] = useState<boolean | null>(null)
  const [pending, setPending] = useState<Session | null>(null)
  const [choosing, setChoosing] = useState(false)
  const top = useRef<HTMLElement>(null)
  const list = useRef<HTMLElement>(null)
  const count = Object.keys(results).length
  const total = topic.words.length
  const review = topic.words.filter(word => results[word.cue] === 'review')
  const topicIndex = WRITING_TOPICS.findIndex(item => item.id === topic.id)
  const nextTopic = topicIndex < 0 ? undefined : WRITING_TOPICS[topicIndex + 1]

  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' })
  }, [saved])

  const change = (session: Session) => {
    setChoosing(false)
    if (dirty && saved === null) setPending(session)
    else start(session)
  }

  const applyToAll = (change: Partial<SheetView>) => {
    setViews(current => Object.fromEntries(topic.words.map(({ cue }) => [
      cue, { ...(current[cue] ?? initialView), ...change },
    ])))
  }

  const finishWord = (index: number, rating: WritingRating) => {
    const word = topic.words[index]
    if (results[word.cue]) return
    const updated = { ...results, [word.cue]: rating }
    setDirty(true)
    setResults(updated)
    const next = nextUnfinishedWord(topic.words, updated, index)
    if (next === -1) {
      setSaved(registerWritingSession(topic, mode, startedAt))
      return
    }
    const element = list.current?.children[next]
    if (!(element instanceof HTMLElement)) return
    const reducedMotion = preferences.reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.focus({ preventScroll: true })
    element.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })
  }

  return (
    <Box as="section" ref={top} className={styles.page} aria-label="Caderno de escrita">
      <BackLink to={`${japanesePaths.practice}?activity=writing`}>Voltar à prática</BackLink>
      <Box as="header" className={styles.header}>
        <Box as="div">
          <Typography className={styles.eyebrow} variant="label" color="blue-soft-text">
            <NotebookPen size={18} aria-hidden="true" /> Caderno de escrita
          </Typography>
          <Typography variant="display">{topic.title}</Typography>
        </Box>
        <Button startIcon={<LayoutGrid size={16} aria-hidden="true" />} variant="outline" onClick={() => setChoosing(true)}>
          Temas
        </Button>
      </Box>
      {saved === null ? (
        <>
          <Box as="div" className={styles.toolbar}>
            <Box as="div" className={styles.modes} role="group" aria-label="Modo de escrita">
              <Button size="sm" aria-pressed={mode === 'guided'} variant={mode === 'guided' ? 'soft' : 'ghost'}
                onClick={() => mode !== 'guided' && change({ topic, mode: 'guided' })}>Guiado</Button>
              <Button size="sm" aria-pressed={mode === 'recall'} variant={mode === 'recall' ? 'soft' : 'ghost'}
                onClick={() => mode !== 'recall' && change({ topic, mode: 'recall' })}>De memória</Button>
            </Box>
            <ProgressBar className={styles.progress} value={count} max={total} label={`${count} de ${total} ${total === 1 ? 'palavra' : 'palavras'}`} size="sm" />
            <Box as="div" className={styles.controls}>
              {mode === 'guided' && <GuideOptions onApply={applyToAll} />}
              <IconButton label="Reiniciar sessão" title="Reiniciar sessão" onClick={() => change({ topic, mode })}>
                <RotateCcw size={18} />
              </IconButton>
            </Box>
          </Box>
          <Typography variant="caption" as="p" className={styles.hint}>
            {mode === 'guided'
              ? 'Trace um caractere por quadro. Use ▶ para ver a ordem dos traços e compare sua escrita com o modelo.'
              : 'Observe a imagem e escreva em kana. Revele a resposta para comparar e marcar o que quer revisar.'}
          </Typography>
          <Box as="div" ref={list} className={styles.list}>
            {topic.words.map((word, index) => (
              <WordSheet
                key={word.cue}
                word={word}
                number={index + 1}
                mode={mode}
                rating={results[word.cue]}
                view={views[word.cue] ?? initialView}
                onViewChange={view => setViews(current => ({ ...current, [word.cue]: view }))}
                romajiHint={preferences.romajiSupport === 'temporary'}
                onAttempt={() => setDirty(true)}
                onComplete={rating => finishWord(index, rating)}
              />
            ))}
          </Box>
        </>
      ) : (
        <Box as="section" className={styles.summary} aria-live="polite">
          <CheckCircle2 size={40} aria-hidden="true" />
          <Typography variant="title">Sessão concluída</Typography>
          <Typography variant="body">
            {total === 1 ? '1 palavra praticada' : `${total} palavras praticadas`}
            {mode === 'recall' && ` · Lembrei de ${total - review.length} · Revisar ${review.length}`}
          </Typography>
          {!saved && <Callout tone="danger">Não foi possível salvar a sessão neste dispositivo.</Callout>}
          {review.length > 0 ? (
            <Button onClick={() => start({ mode, topic: { ...topic, words: review } })}>Refazer as marcadas</Button>
          ) : mode === 'guided' ? (
            <Button onClick={() => start({ topic, mode: 'recall' })}>Praticar de memória</Button>
          ) : null}
          <Box as="div" className={styles.summaryActions}>
            <Button variant="ghost" onClick={() => start({ topic, mode })}>Repetir sessão</Button>
            {nextTopic && <Button variant="outline" endIcon={<ArrowRight size={16} aria-hidden="true" />} onClick={() => start({ topic: nextTopic, mode })}>
              {nextTopic.title}
            </Button>}
          </Box>
        </Box>
      )}
      <a className={styles.credits} href={credits} target="_blank" rel="noreferrer">Créditos dos traços e ilustrações</a>
      <Topics open={choosing} onOpenChange={setChoosing} onSelect={topic => change({ topic, mode })} />
      <ConfirmDialog
        open={pending !== null}
        onOpenChange={open => { if (!open) setPending(null) }}
        title="Começar outra sessão?"
        description="Os traços e o progresso desta sessão serão apagados. As sessões já concluídas continuam no histórico."
        cancelLabel="Continuar aqui"
        confirmLabel="Começar de novo"
        onConfirm={() => { if (pending) start(pending) }}
      />
    </Box>
  )
}

export default function Workbook() {
  const [session, setSession] = useState<Session & { id: number }>({ topic: WRITING_TOPICS[0], mode: 'guided', id: 0 })
  return <WritingSession key={session.id} {...session} start={next => setSession({ ...next, id: session.id + 1 })} />
}
