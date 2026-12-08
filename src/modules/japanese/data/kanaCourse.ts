import { HIRAGANA_GROUPS } from './hiragana'

export type JapaneseKanaScript = 'hiragana' | 'katakana'

export interface JapaneseKanaCourseItem {
  character: string
  reading: string
}

export interface JapaneseKanaCourseExample {
  japanese: string
  note: string
}

export interface JapaneseKanaCourseLesson {
  id: string
  unitId: string
  title: string
  objective: string
  script: JapaneseKanaScript | 'both'
  groupIds?: readonly string[]
  items?: readonly JapaneseKanaCourseItem[]
  notes: readonly string[]
  examples?: readonly JapaneseKanaCourseExample[]
}

const yoonItems: JapaneseKanaCourseItem[] = [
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
].map(([character, reading]) => ({ character, reading }))

const katakanaYoonItems = yoonItems.map(({ character, reading }) => ({
  character: [...character].map((value) => String.fromCharCode(value.charCodeAt(0) + 0x60)).join(''),
  reading,
}))
const unvoicedYoonItems = yoonItems.slice(0, 21)
const voicedYoonItems = yoonItems.slice(21)
const unvoicedKatakanaYoonItems = katakanaYoonItems.slice(0, 21)
const voicedKatakanaYoonItems = katakanaYoonItems.slice(21)

const katakanaLoanSoundItems: JapaneseKanaCourseItem[] = [
  { character: 'ウィ', reading: 'wi' }, { character: 'ウェ', reading: 'we' }, { character: 'ウォ', reading: 'wo' },
  { character: 'シェ', reading: 'she' }, { character: 'ジェ', reading: 'je' }, { character: 'チェ', reading: 'che' },
  { character: 'ティ', reading: 'ti' }, { character: 'ディ', reading: 'di' },
  { character: 'ファ', reading: 'fa' }, { character: 'フィ', reading: 'fi' },
  { character: 'フェ', reading: 'fe' }, { character: 'フォ', reading: 'fo' },
  { character: 'ヴァ', reading: 'va' }, { character: 'ヴィ', reading: 'vi' }, { character: 'ヴ', reading: 'vu' },
]

const rhythmItems: JapaneseKanaCourseItem[] = [
  { character: 'きって', reading: 'kitte' },
  { character: 'がっこう', reading: 'gakkou' },
  { character: 'ざっし', reading: 'zasshi' },
  { character: 'おかあさん', reading: 'okaasan' },
  { character: 'せんせい', reading: 'sensei' },
  { character: 'コーヒー', reading: 'koohii' },
  { character: 'スーパー', reading: 'suupaa' },
  { character: 'きょう', reading: 'kyou' },
]

/**
 * Progressive kana sequence woven into N5 units. Romaji appears only as a
 * temporary pronunciation cue in each new-character lesson; later recall is
 * driven by audio and the Japanese forms themselves.
 */
export const JAPANESE_KANA_COURSE_LESSONS: readonly JapaneseKanaCourseLesson[] = [
  {
    id: 'n5-kana-hiragana-1', unitId: 'n5-first-steps',
    title: 'Hiragana: vogais, K e S', objective: 'Ouvir e reconhecer あ–お, か–こ e さ–そ.',
    script: 'hiragana', groupIds: ['V', 'K', 'S'],
    notes: ['Hiragana aparece em palavras japonesas e partes gramaticais. Cada kana representa uma mora, uma unidade curta de ritmo; kanji será estudado dentro das palavras.', 'Escute o som antes de tentar nomear o caractere. O romaji aparece nesta apresentação como apoio temporário; nos exercícios, você recupera o kana pelo áudio.'],
  },
  {
    id: 'n5-kana-hiragana-2', unitId: 'n5-self-introductions',
    title: 'Hiragana: T, N e H', objective: 'Reconhecer as linhas た, な e は em nomes e frases curtas.',
    script: 'hiragana', groupIds: ['T', 'N', 'H'],
    notes: ['Alguns sons mudam em relação ao português: ち é “chi”, つ é “tsu” e ふ fica entre “fu” e “hu”.', 'Em はじめまして, は tem o som “ha”; como partícula de tópico, は é pronunciado “wa”.'],
  },
  {
    id: 'n5-kana-katakana-1', unitId: 'n5-self-introductions',
    title: 'Katakana: vogais, K e S', objective: 'Reconhecer ア–オ, カ–コ e サ–ソ em nomes e palavras estrangeiras.',
    script: 'katakana', groupIds: ['V', 'K', 'S'],
    notes: ['Katakana representa os mesmos sons básicos do hiragana e aparece muito em nomes estrangeiros, empréstimos e destaques.', 'Compare o som de cada caractere com o hiragana correspondente; as formas são diferentes, mas os sons coincidem.'],
  },
  {
    id: 'n5-kana-hiragana-3', unitId: 'n5-people-things-and-numbers',
    title: 'Hiragana: M, Y, R, W e ん', objective: 'Ler as linhas restantes do hiragana básico em palavras familiares.',
    script: 'hiragana', groupIds: ['M', 'Y', 'R', 'W', 'NF'],
    notes: ['A linha Y tem apenas や, ゆ e よ. A linha W atual usa わ e を; を aparece principalmente como partícula.', 'ん é uma mora própria. Escute a palavra inteira para perceber como o som nasal se conecta ao que vem depois.'],
  },
  {
    id: 'n5-kana-katakana-2', unitId: 'n5-people-things-and-numbers',
    title: 'Katakana: T, N e H', objective: 'Reconhecer タ–ト, ナ–ノ e ハ–ホ em rótulos e nomes.',
    script: 'katakana', groupIds: ['T', 'N', 'H'],
    notes: ['Katakana mantém os sons básicos do hiragana. A forma visual muda; ouvir e comparar ajuda a separar os dois sistemas.', 'Use os exemplos e o áudio como pista de leitura, sem depender de uma legenda permanente em romaji.'],
  },
  {
    id: 'n5-kana-katakana-3', unitId: 'n5-routines-and-time',
    title: 'Katakana: M, Y, R, W e ン', objective: 'Reconhecer as linhas restantes do katakana básico.',
    script: 'katakana', groupIds: ['M', 'Y', 'R', 'W', 'NF'],
    notes: ['Agora você já pode reconhecer o conjunto básico dos dois silabários. Retome os caracteres que ainda confundem antes de avançar.', 'A leitura de palavras depende do contexto e, em alguns casos, de sons alongados que serão praticados mais adiante.'],
  },
  {
    id: 'n5-kana-hiragana-dakuten-1', unitId: 'n5-routines-and-time',
    title: 'Hiragana: marcas sonoras G e Z', objective: 'Perceber como ゛ transforma K em G e S em Z.',
    script: 'hiragana', groupIds: ['G', 'Z'],
    notes: ['Os dois traços pequenos ゛ são chamados dakuten. Eles alteram o som da linha: か vira が e さ vira ざ.', 'Compare cada forma marcada à sua linha de origem; o sinal altera o som, não cria um sistema separado.'],
  },
  {
    id: 'n5-kana-hiragana-dakuten-2', unitId: 'n5-food-and-requests',
    title: 'Hiragana: D, B e P', objective: 'Distinguir as marcas sonoras das linhas T e H.',
    script: 'hiragana', groupIds: ['D', 'B', 'P'],
    notes: ['゛ transforma T em D e H em B. O pequeno círculo ゜ transforma H em P: は, ば e ぱ têm sons diferentes.', 'Algumas combinações de D são raras no japonês atual. Reconheça a regra e pratique os exemplos mais comuns em palavras.'],
  },
  {
    id: 'n5-kana-katakana-dakuten-1', unitId: 'n5-food-and-requests',
    title: 'Katakana: marcas sonoras G e Z', objective: 'Reconhecer ガ–ゴ e ザ–ゾ em palavras emprestadas.',
    script: 'katakana', groupIds: ['G', 'Z'],
    notes: ['Dakuten também funciona no katakana: カ vira ガ e サ vira ザ.', 'Leia os pares em voz alta e observe os dois traços no canto superior direito.'],
  },
  {
    id: 'n5-kana-katakana-dakuten-2', unitId: 'n5-family-home-and-location',
    title: 'Katakana: D, B e P', objective: 'Reconhecer as marcas sonoras do katakana em nomes e produtos.',
    script: 'katakana', groupIds: ['D', 'B', 'P'],
    notes: ['゛ e ゜ também mudam o som do katakana: ハ, バ e パ são três caracteres distintos.', 'Depois desta etapa, os grupos básicos e suas marcas sonoras já foram apresentados nos dois sistemas.'],
  },
  {
    id: 'n5-kana-hiragana-combinations', unitId: 'n5-town-and-transport',
    title: 'Hiragana: combinações com ゃ, ゅ e ょ', objective: 'Ler combinações em que um kana pequeno se junta ao anterior.',
    script: 'hiragana', items: unvoicedYoonItems,
    notes: ['O pequeno ゃ, ゅ ou ょ se une ao kana anterior e forma uma só mora: き + ゃ = きゃ.', 'O tamanho importa: や é uma mora; ゃ precisa se ligar ao caractere anterior.'],
    examples: [
      { japanese: 'きょう', note: 'きょ + う: “hoje”; ouça as moras sem inserir uma pausa.' },
      { japanese: 'しゃしん', note: 'しゃ aparece junto, sem separar し e ゃ.' },
    ],
  },
  {
    id: 'n5-kana-katakana-combinations', unitId: 'n5-town-and-transport',
    title: 'Katakana: combinações com ャ, ュ e ョ', objective: 'Reconhecer combinações frequentes do katakana em nomes e palavras.',
    script: 'katakana', items: unvoicedKatakanaYoonItems,
    notes: ['O katakana combina pequenos ャ, ュ e ョ com o caractere anterior, como キャ e シュ.', 'O caractere pequeno se liga ao anterior e os dois formam uma mora; compare com o tamanho regular de ヤ, ユ e ヨ.'],
    examples: [
      { japanese: 'キャメラ', note: 'キャ começa com uma combinação de dois caracteres que formam uma mora.' },
      { japanese: 'コーヒー', note: 'O traço ー alonga a vogal anterior em katakana.' },
    ],
  },
  {
    id: 'n5-kana-hiragana-voiced-combinations', unitId: 'n5-free-time-and-past',
    title: 'Hiragana: combinações sonoras', objective: 'Ler combinações de ゃ, ゅ e ょ após sons marcados.',
    script: 'hiragana', items: voicedYoonItems,
    notes: ['A mesma combinação funciona após kana com dakuten: ぎ + ゃ = ぎゃ e じ + ょ = じょ.', 'Ouça a palavra completa; a combinação continua sendo uma mora, mesmo quando usa dois caracteres.'],
    examples: [{ japanese: 'じょうず', note: 'じょ é uma combinação; escute o som contínuo antes de う.' }],
  },
  {
    id: 'n5-kana-katakana-voiced-combinations', unitId: 'n5-free-time-and-past',
    title: 'Katakana: combinações sonoras', objective: 'Reconhecer combinações sonoras como ギャ e ジュ.',
    script: 'katakana', items: voicedKatakanaYoonItems,
    notes: ['Dakuten também pode aparecer no primeiro kana de uma combinação: ギ + ャ = ギャ.', 'Leia a forma pequena como parte do bloco sonoro, sem acrescentar uma mora separada.'],
    examples: [{ japanese: 'ジャズ', note: 'ジャ inicia uma palavra emprestada e soa como uma unidade.' }],
  },
  {
    id: 'n5-kana-katakana-loan-sounds', unitId: 'n5-plans-and-invitations',
    title: 'Katakana: sons em palavras estrangeiras', objective: 'Ler combinações como ファ, ティ e ウィ em empréstimos.',
    script: 'katakana', items: katakanaLoanSoundItems,
    notes: ['Pequenos ァ, ィ, ェ e ォ ajudam a representar sons de outras línguas que não aparecem nas linhas básicas.', 'A pronúncia se adapta ao sistema sonoro japonês, então a palavra completa e o contexto continuam importantes.'],
    examples: [
      { japanese: 'ファイル', note: 'ファ aproxima o som “fa” usando dois caracteres.' },
      { japanese: 'ティー', note: 'ティ representa “ti”; ー prolonga a vogal.' },
    ],
  },
  {
    id: 'n5-kana-rhythm', unitId: 'n5-plans-and-invitations',
    title: 'Ritmo: vogais longas e pequeno っ', objective: 'Ouvir diferenças de duração que podem mudar a palavra.',
    script: 'both', items: rhythmItems,
    notes: ['Cada mora ocupa aproximadamente uma batida. Vogais longas ocupam mais tempo; o pequeno っ indica uma pausa curta antes da consoante seguinte.', 'No katakana, ー marca uma vogal longa. Em hiragana, a escrita depende da palavra e costuma usar outra vogal.'],
    examples: [
      { japanese: 'きって', note: 'O pequeno っ cria uma pausa antes do T.' },
      { japanese: 'がっこう', note: 'Há uma pausa curta em っ e uma vogal longa em こう.' },
      { japanese: 'おかあさん', note: 'あ prolonga o som anterior em か.' },
      { japanese: 'コーヒー', note: 'Cada ー prolonga a vogal anterior.' },
    ],
  },
]

const toKatakana = (text: string) => [...text]
  .map((character) => String.fromCharCode(character.charCodeAt(0) + 0x60))
  .join('')

export function getJapaneseKanaCourseItems(lesson: JapaneseKanaCourseLesson): JapaneseKanaCourseItem[] {
  if (lesson.items) return [...lesson.items]
  const groups = new Map(HIRAGANA_GROUPS.map((group) => [group.id, group] as const))
  return (lesson.groupIds ?? []).flatMap((groupId) => groups.get(groupId)?.chars.map(({ char, romaji }) => ({
    character: lesson.script === 'katakana' ? toKatakana(char) : char,
    reading: romaji,
  })) ?? [])
}

export const JAPANESE_KANA_COURSE_LESSONS_BY_ID = new Map(
  JAPANESE_KANA_COURSE_LESSONS.map((lesson) => [lesson.id, lesson] as const),
)
