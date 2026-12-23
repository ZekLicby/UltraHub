import { useState } from 'react'
import { ArrowDown, BookOpen, Check, Eraser, Eye, EyeOff, Keyboard, Maximize2, Minimize2, Undo2 } from 'lucide-react'
import { Box, Button, IconButton, Input, JapaneseAudioButton, Popover, PopoverContent, PopoverTrigger, Tag, Typography } from '../../../components'
import type { WritingWord } from '../../../modules/japanese/data/writingVocabulary'
import { matchesWritingAnswer, type InkStroke, type WritingMode, type WritingRating } from '../../../modules/japanese/game/writingGame'
import { WritingCell } from './WritingCell'
import { WordPicture } from './WordPicture'
import styles from './WordSheet.module.css'

export interface SheetView {
  form: 'reading' | 'spelling'
  showGuide: boolean
}

interface WordSheetProps {
  word: WritingWord
  number: number
  mode: WritingMode
  rating?: WritingRating
  romajiHint: boolean
  view: SheetView
  onViewChange: (view: SheetView) => void
  onAttempt: () => void
  onComplete: (rating: WritingRating) => void
}

function Sentence({ word, romajiHint }: { word: WritingWord; romajiHint: boolean }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" startIcon={<BookOpen size={16} aria-hidden="true" />}>Frase</Button>
      </PopoverTrigger>
      <PopoverContent className={styles.sentence} aria-label="Frase de exemplo" collisionPadding={12}>
        {romajiHint && <Typography variant="caption">Leitura de apoio · {word.romaji}</Typography>}
        <Typography lang="ja" variant="subtitle" as="p">{word.example}</Typography>
        <Typography variant="body">{word.translation}</Typography>
        <JapaneseAudioButton text={word.example} label="Ouvir frase" />
      </PopoverContent>
    </Popover>
  )
}

export function WordSheet({ word, number, mode, rating, romajiHint, view, onViewChange, onAttempt, onComplete }: WordSheetProps) {
  const [strokes, setStrokes] = useState<Record<SheetView['form'], InkStroke[]>>({ reading: [], spelling: [] })
  const [large, setLarge] = useState(false)
  const [answer, setAnswer] = useState<'attempt' | 'forgot' | null>(null)
  const [typing, setTyping] = useState(false)
  const [input, setInput] = useState('')
  const [hint, setHint] = useState(false)
  const recall = mode === 'recall'
  const revealed = answer !== null
  const hidden = recall && !revealed
  const hasKanji = word.spelling !== word.reading
  const form = hasKanji ? view.form : 'reading'
  const showGuide = !hidden && view.showGuide
  const target = [...word[form]]
  const ink = strokes[form]
  const written = new Set(ink.map(stroke => stroke.cell)).size
  const canCheck = typing ? Boolean(input.trim()) : written === target.length
  const matches = typing && matchesWritingAnswer(input, word)
  const action = canCheck ? 'Revelar resposta' : 'Não lembro'
  const kanaLabel = /^[ァ-ヶー]+$/u.test(word.reading) ? 'Katakana' : /[ァ-ヶ]/u.test(word.reading) ? 'Kana' : 'Hiragana'
  const updateInk = (next: InkStroke[]) => setStrokes(current => ({ ...current, [form]: next }))

  const reveal = (result: 'attempt' | 'forgot' = 'attempt') => {
    onAttempt()
    setAnswer(result)
  }

  return (
    <Box as="article" className={styles.sheet} aria-label={`Palavra ${number}`} tabIndex={-1} data-complete={Boolean(rating)}>
      <Box as="header" className={styles.header}>
        <span className={styles.index}>{rating ? <Check size={18} aria-label="Concluída" /> : String(number).padStart(2, '0')}</span>
        <Box as="div" className={styles.title} aria-live="polite">
          {hidden ? (
            <>
              <Typography as="h2" variant="subtitle">{hint ? word.meaning : 'O que a imagem mostra?'}</Typography>
              <Tag size="sm">{kanaLabel}</Tag>
            </>
          ) : (
            <>
              <Typography as="h2" lang="ja" variant="title" size="2xl">{word.reading}</Typography>
              {hasKanji && <Typography as="span" lang="ja" size="lg" color="blue-soft-text">{word.spelling}</Typography>}
              <Typography variant="caption" size="md">{word.meaning}</Typography>
            </>
          )}
        </Box>
        <Box as="div" className={styles.actions}>
          {hidden ? (
            <Button variant="soft" size="sm" aria-pressed={hint} onClick={() => setHint(!hint)}>{hint ? 'Ocultar dica' : 'Dica'}</Button>
          ) : (
            <>
              <JapaneseAudioButton text={word.reading} label="Ouvir" />
              <Sentence word={word} romajiHint={romajiHint} />
            </>
          )}
        </Box>
      </Box>

      <Box as="div" className={styles.practice} data-large={large || undefined}>
        <Box as="div" className={styles.picture}>
          <WordPicture word={word} />
        </Box>
        {typing ? (
          <Box as="div" className={styles.typed}>
            <Input
              label="Sua resposta em japonês"
              value={input}
              autoComplete="off"
              lang="ja"
              maxLength={30}
              readOnly={revealed}
              onChange={event => { onAttempt(); setInput(event.target.value) }}
              onKeyDown={event => {
                if (event.key === 'Enter' && !event.nativeEvent.isComposing && hidden && canCheck) reveal()
              }}
              fullWidth
            />
            {answer === 'attempt' && (
              <Typography role="status" variant="label" color={matches ? 'green-soft-text' : 'orange-soft-text'}>
                {matches ? 'A escrita confere.' : `Compare sua resposta com ${word.reading}.`}
              </Typography>
            )}
          </Box>
        ) : (
          <Box as="div" className={styles.frames}>
            {target.map((character, index) => (
              <WritingCell
                key={`${form}-${index}-${showGuide}`}
                index={index}
                character={character}
                ink={ink.filter(stroke => stroke.cell === index)}
                guide={showGuide}
                onStroke={stroke => { onAttempt(); updateInk([...ink, stroke]) }}
              />
            ))}
          </Box>
        )}
      </Box>

      <Box as="div" className={styles.toolbar}>
        <Box as="div" className={styles.tools}>
          {!hidden && hasKanji && !typing && (
            <Box as="div" className={styles.forms} role="group" aria-label="Forma de escrita">
              <Button size="sm" variant={form === 'reading' ? 'soft' : 'ghost'} aria-pressed={form === 'reading'} onClick={() => onViewChange({ ...view, form: 'reading' })}>Kana</Button>
              <Button size="sm" variant={form === 'spelling' ? 'soft' : 'ghost'} aria-pressed={form === 'spelling'} onClick={() => onViewChange({ ...view, form: 'spelling' })}>Kanji</Button>
            </Box>
          )}
          {!typing && (
            <>
              {!hidden && (
                <IconButton label={showGuide ? 'Ocultar modelo' : 'Mostrar modelo'} title={showGuide ? 'Ocultar modelo' : 'Mostrar modelo'} onClick={() => onViewChange({ ...view, showGuide: !showGuide })}>
                  {showGuide ? <Eye size={18} /> : <EyeOff size={18} />}
                </IconButton>
              )}
              <IconButton label={large ? 'Reduzir quadros' : 'Ampliar quadros'} title={large ? 'Reduzir quadros' : 'Ampliar quadros'} onClick={() => setLarge(!large)}>
                {large ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </IconButton>
              <IconButton label="Desfazer último traço" title="Desfazer último traço" disabled={!ink.length} onClick={() => updateInk(ink.slice(0, -1))}><Undo2 size={18} /></IconButton>
              <IconButton label="Limpar palavra" title="Limpar palavra" disabled={!ink.length} onClick={() => updateInk([])}><Eraser size={18} /></IconButton>
            </>
          )}
          {hidden && (
            <Button size="sm" variant="ghost" onClick={() => setTyping(!typing)} startIcon={<Keyboard size={16} aria-hidden="true" />}>
              {typing ? 'Escrever à mão' : 'Digitar'}
            </Button>
          )}
        </Box>

        <Box as="div" className={styles.actions}>
          {rating ? (
            <Tag color={rating === 'review' ? 'orange' : 'green'}>{rating === 'review' ? 'Revisar no fim' : 'Concluída'}</Tag>
          ) : recall && revealed ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => onComplete('review')}>Preciso revisar</Button>
              {answer === 'attempt' && (!typing || matches) && <Button size="sm" onClick={() => onComplete('remembered')}>Lembrei</Button>}
            </>
          ) : (
            <>
              {!typing && written === 0 && (
                <Button variant="ghost" color="gray" size="sm" onClick={() => hidden ? reveal() : onComplete('practiced')}>Fiz no papel</Button>
              )}
              <Button
                size="sm"
                disabled={!hidden && !canCheck}
                onClick={() => hidden ? reveal(canCheck ? 'attempt' : 'forgot') : onComplete('practiced')}
                endIcon={!hidden && <ArrowDown size={16} aria-hidden="true" />}
              >
                {hidden ? action : 'Concluir'}
                {!hidden && written > 0 && !canCheck && ` · ${written}/${target.length}`}
              </Button>
            </>
          )}
        </Box>
      </Box>
    </Box>
  )
}
