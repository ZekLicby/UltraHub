export interface TurkishLetter {
  upper: string
  lower: string
  name: string
  kind: 'vowel' | 'consonant'
}

const vowel = (upper: string, lower: string, name = lower): TurkishLetter => ({ upper, lower, name, kind: 'vowel' })
const consonant = (upper: string, lower: string, name: string): TurkishLetter => ({ upper, lower, name, kind: 'consonant' })

export const TURKISH_ALPHABET: TurkishLetter[] = [
  vowel('A', 'a'),
  consonant('B', 'b', 'be'),
  consonant('C', 'c', 'ce'),
  consonant('Ç', 'ç', 'çe'),
  consonant('D', 'd', 'de'),
  vowel('E', 'e'),
  consonant('F', 'f', 'fe'),
  consonant('G', 'g', 'ge'),
  consonant('Ğ', 'ğ', 'yumuşak ge'),
  consonant('H', 'h', 'he'),
  vowel('I', 'ı'),
  vowel('İ', 'i'),
  consonant('J', 'j', 'je'),
  consonant('K', 'k', 'ke'),
  consonant('L', 'l', 'le'),
  consonant('M', 'm', 'me'),
  consonant('N', 'n', 'ne'),
  vowel('O', 'o'),
  vowel('Ö', 'ö'),
  consonant('P', 'p', 'pe'),
  consonant('R', 'r', 're'),
  consonant('S', 's', 'se'),
  consonant('Ş', 'ş', 'şe'),
  consonant('T', 't', 'te'),
  vowel('U', 'u'),
  vowel('Ü', 'ü'),
  consonant('V', 'v', 've'),
  consonant('Y', 'y', 'ye'),
  consonant('Z', 'z', 'ze'),
]

export interface VowelTraits {
  letter: string
  position: 'anterior' | 'posterior'
  rounded: boolean
  height: 'baixa' | 'média' | 'alta'
}

export const VOWEL_TRAITS: VowelTraits[] = [
  { letter: 'a', position: 'posterior', rounded: false, height: 'baixa' },
  { letter: 'e', position: 'anterior', rounded: false, height: 'média' },
  { letter: 'ı', position: 'posterior', rounded: false, height: 'alta' },
  { letter: 'i', position: 'anterior', rounded: false, height: 'alta' },
  { letter: 'o', position: 'posterior', rounded: true, height: 'média' },
  { letter: 'ö', position: 'anterior', rounded: true, height: 'média' },
  { letter: 'u', position: 'posterior', rounded: true, height: 'alta' },
  { letter: 'ü', position: 'anterior', rounded: true, height: 'alta' },
]

export const SORTING_EXAMPLE = ['cam', 'çay', 'dağ', 'ev', 'göz', 'ışık', 'iş', 'ok', 'öz', 'su', 'şeker', 'uzun', 'üç']

export const SOUND_VALUES: Record<string, { ipa: string; approximation: string }> = {
  A: { ipa: '/a/', approximation: '"a" de "casa"' },
  B: { ipa: '/b/', approximation: '"b" de "bola"' },
  C: { ipa: '/dʒ/', approximation: '"dj" de "dia" em muitas variedades; "j" do inglês em "jam"' },
  Ç: { ipa: '/tʃ/', approximation: '"tch" de "tchau"' },
  D: { ipa: '/d/', approximation: '"d" de "data", sempre assim, mesmo antes de i' },
  E: { ipa: '/e/', approximation: '"e" de "ele"' },
  F: { ipa: '/f/', approximation: '"f" de "faca"' },
  G: { ipa: '/ɡ/, /ɟ/', approximation: '"g" de "gato"; perto de vogais anteriores fica mais palatal' },
  Ğ: { ipa: '[ː], [.], [j]', approximation: 'sem equivalente: veja a seção sobre o Ğ' },
  H: { ipa: '/h/', approximation: 'sopro, como o "h" do inglês em "hot"' },
  I: { ipa: '/ɯ/', approximation: 'sem equivalente simples: parecido com "u", mas com os lábios esticados' },
  İ: { ipa: '/i/', approximation: '"i" de "vida"' },
  J: { ipa: '/ʒ/', approximation: '"j" de "janela"' },
  K: { ipa: '/k/, /c/', approximation: '"c" de "casa"; perto de vogais anteriores fica mais palatal' },
  L: { ipa: '/l/, /ɫ/', approximation: '"l" de "lua"' },
  M: { ipa: '/m/', approximation: '"m" de "mala"' },
  N: { ipa: '/n/', approximation: '"n" de "navio"' },
  O: { ipa: '/o/', approximation: '"o" de "avô"' },
  Ö: { ipa: '/œ/', approximation: 'sem equivalente: como o "eu" do francês em "sœur", com lábios arredondados' },
  P: { ipa: '/p/', approximation: '"p" de "pato"' },
  R: { ipa: '/ɾ/', approximation: '"r" de "caro"' },
  S: { ipa: '/s/', approximation: '"s" de "sapo"' },
  Ş: { ipa: '/ʃ/', approximation: '"ch" de "chuva"' },
  T: { ipa: '/t/', approximation: '"t" de "tapete", sempre assim, mesmo antes de i' },
  U: { ipa: '/u/', approximation: '"u" de "uva"' },
  Ü: { ipa: '/y/', approximation: 'sem equivalente: como o "u" do francês em "tu", com lábios arredondados' },
  V: { ipa: '/v/', approximation: '"v" de "vaca"' },
  Y: { ipa: '/j/', approximation: '"i" de "iate"' },
  Z: { ipa: '/z/', approximation: '"z" de "zebra"' },
}
