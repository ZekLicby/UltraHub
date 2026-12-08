import { HIRAGANA_GROUPS } from '../data/hiragana'
import { JAPANESE_COURSE_SENTENCES } from '../data/sentenceMining'
import { WORDS, type Word, type WordMode } from '../data/words'
import { JAPANESE_COURSE_LESSONS } from '../data/courseLessons'
import type { JapaneseReviewItem, SentenceReviewItem, WordReviewItem } from './types'

export const wordReviewId = (word: Word, mode: WordMode): string =>
  `word:${word.japanese}:${mode}`

export const wordContentKey = (word: Word): string => `${word.type}:${word.japanese}`

const hiraganaLearningOrder = ['V', 'K', 'S', 'T', 'N', 'H', 'M', 'Y', 'R', 'W', 'NF', 'G', 'Z', 'D', 'B', 'P']
const orderedHiraganaGroups = [
  ...hiraganaLearningOrder,
  ...HIRAGANA_GROUPS.map((group) => group.id).filter((id) => !hiraganaLearningOrder.includes(id)),
]

const hiraganaItems: JapaneseReviewItem[] = orderedHiraganaGroups.flatMap((groupId) =>
  (HIRAGANA_GROUPS.find((group) => group.id === groupId)?.chars ?? []).map((letter) => ({
    id: `hiragana:${letter.char}`,
    kind: 'hiragana' as const,
    letter,
  })),
)

const kanaToRomaji = new Map(
  HIRAGANA_GROUPS.flatMap((group) => group.chars.map(({ char, romaji }) => [char, romaji] as const)),
)
const smallYToVowel = new Map([['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']])

const asHiragana = (character: string): string => {
  const code = character.charCodeAt(0)
  return code >= 0x30a1 && code <= 0x30f6
    ? String.fromCharCode(code - 0x60)
    : character
}

const romanizeKana = (reading: string): string => {
  const characters = [...reading].map(asHiragana)
  let result = ''
  let geminateNext = false

  for (let index = 0; index < characters.length; index += 1) {
    const character = characters[index]
    if (character === 'っ') {
      geminateNext = true
      continue
    }
    if (character === 'ー') {
      const finalVowel = result.match(/[aeiou]$/)?.[0]
      result += finalVowel ?? ''
      continue
    }
    if (character === 'ん') {
      result += 'n'
      continue
    }

    let syllable = kanaToRomaji.get(character) ?? character
    const following = characters[index + 1]
    const followingVowel = following ? smallYToVowel.get(following) : undefined
    if (followingVowel && syllable.endsWith('i')) {
      syllable = `${syllable.slice(0, -1)}y${followingVowel}`
      index += 1
    }

    if (geminateNext && syllable.length > 0) {
      result += syllable.startsWith('ch') ? 't' : syllable[0]
    }
    result += syllable
    geminateNext = false
  }

  return result
}

const existingVocabulary = new Set(WORDS.map((word) => word.japanese))
const courseVocabulary = new Map<string, Word>()
JAPANESE_COURSE_LESSONS.forEach((lesson) => {
  lesson.vocabulary.forEach((entry) => {
    if (existingVocabulary.has(entry.japanese) || courseVocabulary.has(entry.japanese)) return
    const romanization = romanizeKana(entry.reading)
    courseVocabulary.set(entry.japanese, {
      japanese: entry.japanese,
      readingKana: entry.reading,
      romanization,
      meaning: entry.meaning,
      type: 'other',
      acceptedAnswers: {
        meaning: entry.meaning.split(/\s*[;；]\s*/).filter(Boolean),
        sound: [entry.reading],
      },
    })
  })
})
const courseVocabularyWords = [...courseVocabulary.values()]

export const SENTENCE_REVIEW_ITEMS: SentenceReviewItem[] = JAPANESE_COURSE_SENTENCES.map((sentence) => ({
  id: sentence.id,
  kind: 'sentence',
  sentence,
}))

export const REVIEW_ITEMS: JapaneseReviewItem[] = [
  ...hiraganaItems,
  ...WORDS.flatMap((word) =>
    (['meaning', 'sound'] as const).map((mode) => ({
      id: wordReviewId(word, mode),
      kind: 'word' as const,
      word,
      mode,
    })),
  ),
  ...courseVocabularyWords.flatMap((word) =>
    (['meaning', 'sound'] as const).map((mode) => ({
      id: wordReviewId(word, mode),
      kind: 'word' as const,
      word,
      mode,
    })),
  ),
  ...SENTENCE_REVIEW_ITEMS,
]

export const REVIEW_ITEMS_BY_ID = new Map(REVIEW_ITEMS.map((item) => [item.id, item] as const))

export const WORD_REVIEW_ITEMS = REVIEW_ITEMS.filter(
  (item): item is WordReviewItem => item.kind === 'word',
)
