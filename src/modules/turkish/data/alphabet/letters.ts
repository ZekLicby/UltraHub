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
