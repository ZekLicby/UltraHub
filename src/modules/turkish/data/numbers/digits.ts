export interface TurkishDigit {
  value: number
  word: string
  ipa: string
  approximation: string
}

export const TURKISH_DIGITS: TurkishDigit[] = [
  { value: 0, word: 'sıfır', ipa: '/sɯfɯɾ/', approximation: 'O ı é uma vogal sem equivalente no português; o r final é suave.' },
  { value: 1, word: 'bir', ipa: '/biɾ/', approximation: 'Como "bir", com r final suave.' },
  { value: 2, word: 'iki', ipa: '/ici/', approximation: 'Como "i-qui", com o k mais à frente na boca.' },
  { value: 3, word: 'üç', ipa: '/ytʃ/', approximation: 'O ü não existe no português; o ç soa como "tch" de "tchau".' },
  { value: 4, word: 'dört', ipa: '/dœɾt/', approximation: 'O ö não existe no português; termina com r suave e t.' },
  { value: 5, word: 'beş', ipa: '/beʃ/', approximation: 'Como "bech", com o ş de "chuva".' },
  { value: 6, word: 'altı', ipa: '/altɯ/', approximation: 'Como "al-tı", com a vogal ı no fim.' },
  { value: 7, word: 'yedi', ipa: '/jedi/', approximation: 'Como "iê-di", com o d sem som de "dj".' },
  { value: 8, word: 'sekiz', ipa: '/seciz/', approximation: 'Como "se-quiz", com o k mais à frente na boca.' },
  { value: 9, word: 'dokuz', ipa: '/dokuz/', approximation: 'Como "do-kuz", com o z de "zebra".' },
]
