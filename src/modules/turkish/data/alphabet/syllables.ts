export interface SyllableExample {
  word: string
  syllables: string[]
  meaning: string
}

const example = (syllables: string, meaning: string): SyllableExample => ({
  word: syllables.replaceAll('-', ''),
  syllables: syllables.split('-'),
  meaning,
})

export const SYLLABLE_STRUCTURES: { pattern: string; description: string; example: SyllableExample }[] = [
  { pattern: 'V', description: 'só vogal', example: example('o', 'ele, ela') },
  { pattern: 'VC', description: 'vogal e consoante', example: example('ev', 'casa') },
  { pattern: 'CV', description: 'consoante e vogal', example: example('su', 'água') },
  { pattern: 'CVC', description: 'consoante, vogal e consoante', example: example('göz', 'olho') },
  { pattern: 'VCC', description: 'vogal e duas consoantes', example: example('ilk', 'primeiro') },
  { pattern: 'CVCC', description: 'consoante, vogal e duas consoantes', example: example('Türk', 'turco') },
]

export const SYLLABLE_DIVISIONS: SyllableExample[] = [
  example('ma-sa', 'mesa'),
  example('ka-lem', 'caneta, lápis'),
  example('ço-cuk', 'criança'),
  example('şe-ker', 'açúcar'),
  example('a-ğaç', 'árvore'),
  example('ı-şık', 'luz'),
  example('el-ma', 'maçã'),
  example('an-ne', 'mãe'),
  example('sa-at', 'hora, relógio'),
  example('Tür-ki-ye', 'Turquia'),
]

export const VOWEL_WORDS: { vowel: string; example: SyllableExample }[] = [
  { vowel: 'a', example: example('ma-sa', 'mesa') },
  { vowel: 'e', example: example('ev', 'casa') },
  { vowel: 'ı', example: example('kış', 'inverno') },
  { vowel: 'i', example: example('iş', 'trabalho') },
  { vowel: 'o', example: example('o-kul', 'escola') },
  { vowel: 'ö', example: example('göz', 'olho') },
  { vowel: 'u', example: example('su', 'água') },
  { vowel: 'ü', example: example('üç', 'três') },
]

export const SPECIAL_LETTER_WORDS: { letter: string; example: SyllableExample }[] = [
  { letter: 'Ç/ç', example: example('çay', 'chá') },
  { letter: 'Ğ/ğ', example: example('dağ', 'montanha') },
  { letter: 'Ö/ö', example: example('göz', 'olho') },
  { letter: 'Ş/ş', example: example('şe-ker', 'açúcar') },
  { letter: 'Ü/ü', example: example('üç', 'três') },
]

export const SIMPLE_SENTENCES = [
  { text: 'Bu bir ev.', meaning: 'Isto é uma casa.' },
  { text: 'Su soğuk.', meaning: 'A água está fria.' },
  { text: 'Çay sıcak.', meaning: 'O chá está quente.' },
]
