import type { ChapterContentData } from '../levels'
import { TURKISH_ALPHABET } from './letters'

const SOURCES = [
  { label: 'Türk Dil Kurumu — Ses, Harf ve Alfabe', url: 'https://tdk.gov.tr/icerik/yazim-kurallari/ses-harf-ve-alfabe/' },
  {
    label: 'Ketrez, F. Nihan. A Student Grammar of Turkish. Cambridge University Press',
    url: 'https://www.cambridge.org/core/books/student-grammar-of-turkish/D0A828262BA02D073DC39FC155874B2B',
  },
]

export const ALPHABET_CHAPTER_1: ChapterContentData = {
  inReview: true,
  objective: 'Entender o que é um alfabeto e conhecer as características gerais do alfabeto turco moderno.',
  sources: SOURCES,
  blocks: [
    { type: 'heading', text: 'Letra e som não são a mesma coisa' },
    {
      type: 'paragraph',
      text: 'Um alfabeto é o conjunto de letras usado para escrever uma língua. A letra é o símbolo que vemos no papel; o som é o que pronunciamos. Em português, a letra "c" pode representar sons diferentes, como em "casa" e em "cera". Por isso, estudar um alfabeto novo é aprender letras e sons ao mesmo tempo.',
    },
    { type: 'heading', text: 'O alfabeto turco em resumo' },
    {
      type: 'table',
      caption: 'Características do alfabeto turco',
      columns: ['Característica', 'Informação'],
      rows: [
        ['Sistema de escrita', 'Alfabeto latino adaptado'],
        ['Quantidade de letras', '29'],
        ['Vogais', '8'],
        ['Consoantes', '21'],
        ['Direção da escrita', 'Da esquerda para a direita'],
        ['Letras que não fazem parte do alfabeto', [{ foreign: 'Q' }, ', ', { foreign: 'W' }, ' e ', { foreign: 'X' }]],
        ['Adoção do alfabeto latino', 'Reforma de 1928'],
      ],
    },
    { type: 'heading', text: 'Um pouco de história' },
    {
      type: 'paragraph',
      text: 'O turco moderno nem sempre foi escrito com letras latinas. Em 1928, uma reforma adotou o alfabeto latino adaptado, que passou a substituir a escrita de base árabe usada no período otomano.',
    },
    { type: 'heading', text: 'Escrita e pronúncia' },
    {
      type: 'paragraph',
      text: 'A ortografia turca tem uma correspondência bastante regular entre letras e sons, o que facilita a leitura. Isso não quer dizer que cada letra soe como a letra parecida do português, nem que não existam exceções: palavras de origem estrangeira podem manter características próprias de pronúncia.',
    },
    {
      type: 'example',
      foreign: 'şeker',
      translation: 'açúcar',
      focus: 'Ş/ş',
      note: ['A letra ', { foreign: 'ş' }, ' representa o som /ʃ/, o mesmo de "ch" em "chuva". O turco tem uma letra própria para ele.'],
    },
    { type: 'heading', text: 'Diferenças em relação ao português' },
    {
      type: 'list',
      items: [
        'O alfabeto português tem 26 letras; o turco tem 29.',
        ['O turco não usa ', { foreign: 'Q' }, ', ', { foreign: 'W' }, ' e ', { foreign: 'X' }, ' em suas palavras.'],
        [
          'Seis letras turcas não têm correspondente direto no alfabeto português: ',
          { foreign: 'Ç' },
          ', ',
          { foreign: 'Ğ' },
          ', ',
          { foreign: 'I/ı' },
          ' (sem ponto), ',
          { foreign: 'Ö' },
          ', ',
          { foreign: 'Ş' },
          ' e ',
          { foreign: 'Ü' },
          '.',
        ],
        'Os próximos capítulos mostram cada uma delas com calma.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Q, W e X em palavras estrangeiras',
      text: [
        { foreign: 'Q' },
        ', ',
        { foreign: 'W' },
        ' e ',
        { foreign: 'X' },
        ' não são letras do alfabeto turco, mas podem aparecer em nomes próprios estrangeiros, marcas, siglas, citações e palavras não adaptadas.',
      ],
    },
  ],
}

const familiar = TURKISH_ALPHABET.filter((letter) => !'ÇĞIİÖŞÜ'.includes(letter.upper))

export const ALPHABET_CHAPTER_2: ChapterContentData = {
  inReview: true,
  objective: 'Reconhecer as 29 letras do alfabeto turco, suas formas maiúscula e minúscula, seus nomes e a ordem alfabética.',
  sources: SOURCES,
  blocks: [
    { type: 'heading', text: 'A sequência completa' },
    {
      type: 'paragraph',
      text: 'O alfabeto turco tem 29 letras. A tabela mostra a ordem alfabética padrão, as formas maiúscula e minúscula e o nome de cada letra em turco.',
    },
    {
      type: 'table',
      caption: 'As 29 letras do alfabeto turco',
      columns: ['Ordem', 'Maiúscula', 'Minúscula', 'Nome da letra'],
      rows: TURKISH_ALPHABET.map((letter, index) => [
        String(index + 1),
        [{ foreign: letter.upper }],
        [{ foreign: letter.lower }],
        [{ foreign: letter.name }],
      ]),
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Atenção à ordem',
      text: [
        { foreign: 'I/ı' },
        ' vem antes de ',
        { foreign: 'İ/i' },
        ' na ordem alfabética turca. São duas letras diferentes, e não duas formas da mesma letra.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Áudio ainda indisponível',
      text: 'Os nomes das letras aparecem aqui só por escrito. O áudio de referência será adicionado em uma próxima etapa. Até lá, não use aproximações com palavras do português como se fossem a pronúncia correta.',
    },
    { type: 'heading', text: 'Letras que você já conhece' },
    {
      type: 'paragraph',
      text: [
        'Vinte e duas letras têm forma familiar para quem lê português: ',
        familiar.map((letter) => letter.upper).join(', '),
        '. Cuidado: uma forma familiar não garante um som familiar. Um exemplo é o ',
        { foreign: 'C' },
        ', que no turco representa um som diferente do "c" do português.',
      ],
    },
    { type: 'heading', text: 'Letras com formas especiais' },
    {
      type: 'list',
      items: [
        [{ foreign: 'Ç/ç' }, ', ', { foreign: 'Ş/ş' }, ': formas com cedilha.'],
        [{ foreign: 'Ğ/ğ' }, ': um g com um pequeno arco, chamado ', { foreign: 'yumuşak ge' }, '.'],
        [{ foreign: 'Ö/ö' }, ', ', { foreign: 'Ü/ü' }, ': vogais com dois pontos.'],
        [{ foreign: 'I/ı' }, ': i sem ponto. ', { foreign: 'İ/i' }, ': i com ponto, inclusive na maiúscula.'],
      ],
    },
    { type: 'heading', text: 'Q, W e X' },
    {
      type: 'paragraph',
      text: [
        { foreign: 'Q' },
        ', ',
        { foreign: 'W' },
        ' e ',
        { foreign: 'X' },
        ' não fazem parte do alfabeto turco. Elas podem surgir em nomes e palavras estrangeiras, mas isso não as torna letras do alfabeto: um caractere pode aparecer num texto sem pertencer ao alfabeto da língua.',
      ],
    },
  ],
}
