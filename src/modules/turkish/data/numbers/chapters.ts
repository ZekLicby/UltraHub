import type { ChapterSource } from '../../../../components'
import type { ChapterContentData } from '../levels'
import { TURKISH_DIGITS } from './digits'

const WIKIBOOKS_NUMBERS: ChapterSource = {
  label: 'Wikibooks — Turkish/Numbers (os dígitos de 0 a 9 e o uso da vírgula decimal)',
  url: 'https://en.wikibooks.org/wiki/Turkish/Numbers',
  role: 'supports',
}

const WIKIBOOKS_ZAHLEN: ChapterSource = {
  label: 'Wikibooks (alemão) — Türkisch: Zahlen (transcrição IPA dos dígitos)',
  url: 'https://de.wikibooks.org/wiki/T%C3%BCrkisch:_Zahlen',
  role: 'supports',
}

const WIKTIONARY_SEKIZ: ChapterSource = {
  label: 'Wiktionary — sekiz (pronúncia e significado)',
  url: 'https://en.wiktionary.org/wiki/sekiz',
  role: 'supports',
}

const WIKTIONARY_DOKUZ: ChapterSource = {
  label: 'Wiktionary — dokuz (pronúncia e significado)',
  url: 'https://en.wiktionary.org/wiki/dokuz',
  role: 'supports',
}

export const NUMBERS_CHAPTER_1: ChapterContentData = {
  inReview: true,
  objective: 'Reconhecer, escrever e pronunciar os números de 0 a 9 em turco, ouvindo cada um deles.',
  sources: [WIKIBOOKS_NUMBERS, WIKIBOOKS_ZAHLEN, WIKTIONARY_SEKIZ, WIKTIONARY_DOKUZ],
  blocks: [
    { type: 'heading', text: 'Dez números para começar' },
    {
      type: 'paragraph',
      text: 'Os números de 0 a 9 são a base para formar todos os outros. Em turco, cada um é uma palavra própria. A tabela mostra o algarismo, a escrita, a pronúncia em IPA e uma aproximação com o português.',
    },
    {
      type: 'table',
      caption: 'Os números de 0 a 9 em turco',
      columns: ['Número', 'Escrita', 'Pronúncia (IPA)', 'Aproximação em português'],
      rows: TURKISH_DIGITS.map((digit) => [String(digit.value), [{ foreign: digit.word, audio: true }], digit.ipa, digit.approximation]),
    },
    { type: 'heading', text: 'Escute e repita' },
    {
      type: 'paragraph',
      text: 'Toque no botão de cada número, escute e repita em voz alta, devagar. Conte de 0 a 9 e depois de 9 a 0, ouvindo cada palavra antes de falar.',
    },
    {
      type: 'example',
      foreign: 'üç',
      translation: 'três',
      focus: 'Ü/ü',
      note: ['Vogal anterior arredondada, vista no livro de alfabeto, e ', { foreign: 'ç' }, ' com som de "tch".'],
    },
    {
      type: 'example',
      foreign: 'sıfır',
      translation: 'zero',
      focus: 'I/ı',
      note: ['Duas vezes a vogal ', { foreign: 'ı' }, ', sem ponto. Não confunda com ', { foreign: 'i' }, '.'],
    },
    { type: 'heading', text: 'Pontos de atenção' },
    {
      type: 'list',
      items: [
        [{ foreign: 'sıfır' }, ' tem ', { foreign: 'ı' }, ' sem ponto; ', { foreign: 'iki' }, ' e ', { foreign: 'yedi' }, ' têm ', { foreign: 'i' }, ' com ponto.'],
        [{ foreign: 'üç' }, ' e ', { foreign: 'dört' }, ' têm vogais com dois pontos, que mudam o som.'],
        [{ foreign: 'beş' }, ' termina com ', { foreign: 'ş' }, ', o "ch" de "chuva", e ', { foreign: 'üç' }, ' termina com ', { foreign: 'ç' }, ', o "tch" de "tchau".'],
        [{ foreign: 'y' }, ' em ', { foreign: 'yedi' }, ' é consoante, o "i" de "iate".'],
        'Cada sílaba tem uma vogal: sı-fır, i-ki, al-tı, ye-di, se-kiz, do-kuz.',
      ],
    },
    { type: 'link', label: 'Veja o capítulo As 29 letras do alfabeto, no livro do Alfabeto', to: '/languages/turkish/study/alphabet/chapter-2' },
    {
      type: 'callout',
      tone: 'info',
      title: 'Zero e vírgula decimal',
      text: ['O turco usa a vírgula como separador decimal: 0,2 se lê ', { foreign: 'sıfır virgül iki' }, '.'],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Limites desta transcrição',
      text: 'O IPA daqui é simplificado e deixa de fora as marcas de acento das fontes, que o livro de alfabeto ainda não cobre. A voz dos botões é sintética: para a pronúncia exata, compare com a fala de uma pessoa nativa.',
    },
  ],
}
