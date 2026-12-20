import type { ChapterContentData } from '../levels'
import { TURKISH_ALPHABET, VOWEL_TRAITS } from './letters'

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

const consonants = TURKISH_ALPHABET.filter((letter) => letter.kind === 'consonant')

export const ALPHABET_CHAPTER_3: ChapterContentData = {
  inReview: true,
  objective: 'Reconhecer as oito vogais turcas e entender as classificações básicas: anterior ou posterior, arredondada ou não, alta, média ou baixa.',
  sources: SOURCES,
  blocks: [
    { type: 'heading', text: 'O que são vogais' },
    {
      type: 'paragraph',
      text: 'Vogais são sons produzidos sem que o ar encontre obstáculo na boca. Cada sílaba turca tem uma vogal. O turco tem oito vogais, e cada uma é uma letra própria.',
    },
    {
      type: 'paragraph',
      text: ['As vogais são ', { foreign: 'A' }, ', ', { foreign: 'E' }, ', ', { foreign: 'I' }, ', ', { foreign: 'İ' }, ', ', { foreign: 'O' }, ', ', { foreign: 'Ö' }, ', ', { foreign: 'U' }, ' e ', { foreign: 'Ü' }, '.'],
    },
    { type: 'heading', text: 'Como classificar as vogais' },
    {
      type: 'list',
      items: [
        'Anterior ou posterior: a língua fica mais à frente ou mais atrás na boca.',
        'Arredondada ou não arredondada: os lábios ficam arredondados ou esticados.',
        'Alta, média ou baixa: a boca fica mais fechada ou mais aberta.',
      ],
    },
    {
      type: 'table',
      caption: 'Classificação das oito vogais turcas',
      columns: ['Vogal', 'Anterior/posterior', 'Arredondamento', 'Altura'],
      rows: VOWEL_TRAITS.map((vowel) => [
        [{ foreign: vowel.letter }],
        vowel.position === 'anterior' ? 'Anterior' : 'Posterior',
        vowel.rounded ? 'Arredondada' : 'Não arredondada',
        vowel.height[0].toUpperCase() + vowel.height.slice(1),
      ]),
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Altura: três níveis ou dois?',
      text: 'Este livro usa três níveis (alta, média e baixa). Outras gramáticas agrupam as vogais em dois: abertas (a, e, o, ö) e fechadas (ı, i, u, ü). Os dois jeitos descrevem as mesmas vogais; muda só o nível de detalhe.',
    },
    { type: 'heading', text: 'I sem ponto e İ com ponto' },
    {
      type: 'callout',
      tone: 'danger',
      title: 'Não são a mesma letra',
      text: [
        { foreign: 'I/ı' },
        ' (sem ponto) e ',
        { foreign: 'İ/i' },
        ' (com ponto) são letras distintas, cada uma com maiúscula e minúscula próprias. A maiúscula de ',
        { foreign: 'i' },
        ' é ',
        { foreign: 'İ' },
        ', e a de ',
        { foreign: 'ı' },
        ' é ',
        { foreign: 'I' },
        '. Trocar uma pela outra pode mudar a palavra.',
      ],
    },
    {
      type: 'example',
      foreign: 'ışık',
      translation: 'luz',
      focus: 'I/ı',
      note: ['Aqui aparece o ', { foreign: 'ı' }, ' sem ponto, vogal posterior não arredondada.'],
    },
    {
      type: 'example',
      foreign: 'iş',
      translation: 'trabalho',
      focus: 'İ/i',
      note: ['Aqui aparece o ', { foreign: 'i' }, ' com ponto, vogal anterior não arredondada.'],
    },
    { type: 'heading', text: 'O e Ö, U e Ü' },
    {
      type: 'paragraph',
      text: [
        { foreign: 'O' },
        ' e ',
        { foreign: 'U' },
        ' são posteriores. ',
        { foreign: 'Ö' },
        ' e ',
        { foreign: 'Ü' },
        ' têm os mesmos lábios arredondados, mas a língua vai mais para a frente. Os dois pontos indicam essa diferença. ',
        { foreign: 'Ü' },
        ' não tem som igual ao do "u" do português.',
      ],
    },
    {
      type: 'example',
      foreign: 'göz',
      translation: 'olho',
      focus: 'Ö/ö',
      note: ['Vogal anterior arredondada, de altura média.'],
    },
    {
      type: 'example',
      foreign: 'üç',
      translation: 'três',
      focus: 'Ü/ü',
      note: ['Vogal anterior arredondada, de altura alta.'],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Áudio ainda indisponível',
      text: 'Os sons de ö e ü não têm equivalente simples no português, e ler a descrição não basta para pronunciá-los bem. O áudio de referência será adicionado em uma próxima etapa. Até lá, a classificação é só uma orientação.',
    },
  ],
}

export const ALPHABET_CHAPTER_4: ChapterContentData = {
  inReview: true,
  objective: 'Reconhecer as 21 consoantes turcas e identificar os sons que mais se afastam do que um falante de português espera.',
  sources: SOURCES,
  blocks: [
    { type: 'heading', text: 'O que são consoantes' },
    {
      type: 'paragraph',
      text: 'Consoantes são sons produzidos com algum obstáculo ao ar na boca ou na garganta. O turco tem 21 consoantes.',
    },
    {
      type: 'paragraph',
      text: ['As consoantes são ', consonants.map((letter) => letter.upper).join(', '), '.'],
    },
    { type: 'heading', text: 'Consoantes com valores próximos aos do português' },
    {
      type: 'paragraph',
      text: [
        'Muitas consoantes lembram as do português, como ',
        { foreign: 'B' },
        ', ',
        { foreign: 'D' },
        ', ',
        { foreign: 'F' },
        ', ',
        { foreign: 'M' },
        ', ',
        { foreign: 'N' },
        ', ',
        { foreign: 'P' },
        ', ',
        { foreign: 'T' },
        ' e ',
        { foreign: 'Z' },
        '. Isso é só um ponto de partida: o som exato pode variar, e o áudio de referência vai ajudar a conferir.',
      ],
    },
    { type: 'heading', text: 'Consoantes que merecem atenção' },
    {
      type: 'table',
      caption: 'Consoantes que merecem atenção',
      columns: ['Letra', 'Ponto de atenção'],
      rows: [
        [[{ foreign: 'C/c' }], 'Representa o som /dʒ/, parecido com o "dj" de "dia" em muitas variedades do português brasileiro, e com o "j" do inglês em "jam".'],
        [[{ foreign: 'Ç/ç' }], 'Representa o som /tʃ/, parecido com o "tch" de "tchau".'],
        [[{ foreign: 'Ğ/ğ' }], ['É o ', { foreign: 'yumuşak ge' }, ' (g suave). Não deve ser lido como um "g" comum, e sua realização depende do contexto.']],
        [[{ foreign: 'J/j' }], 'Representa o som /ʒ/, como o "j" de "janela".'],
        [[{ foreign: 'Ş/ş' }], 'Representa o som /ʃ/, como o "ch" de "chuva".'],
        [[{ foreign: 'Y/y' }], 'Representa o som /j/, como o início de "iate".'],
      ],
    },
    { type: 'heading', text: 'C e Ç' },
    {
      type: 'paragraph',
      text: [
        { foreign: 'C' },
        ' e ',
        { foreign: 'Ç' },
        ' são sons diferentes: o primeiro é sonoro (/dʒ/) e o segundo é surdo (/tʃ/). Trocar um pelo outro muda a palavra.',
      ],
    },
    {
      type: 'example',
      foreign: 'cam',
      translation: 'vidro',
      focus: 'C/c',
      note: ['Começa com o som /dʒ/.'],
    },
    {
      type: 'example',
      foreign: 'çay',
      translation: 'chá',
      focus: 'Ç/ç',
      note: ['Começa com o som /tʃ/.'],
    },
    { type: 'heading', text: 'S e Ş' },
    {
      type: 'paragraph',
      text: [
        { foreign: 'S' },
        ' é o "s" de "sapo"; ',
        { foreign: 'Ş' },
        ' é o "ch" de "chuva". A cedilha muda o som.',
      ],
    },
    {
      type: 'example',
      foreign: 'su',
      translation: 'água',
      focus: 'S/s',
      note: ['Começa com o som /s/.'],
    },
    {
      type: 'example',
      foreign: 'şeker',
      translation: 'açúcar',
      focus: 'Ş/ş',
      note: ['Começa com o som /ʃ/.'],
    },
    { type: 'heading', text: 'Ğ, J e Y' },
    {
      type: 'list',
      items: [
        [{ foreign: 'Ğ' }, ' nunca começa uma palavra e não tem som de "g" de "gato".'],
        [{ foreign: 'J' }, ' tem o som do "j" de "janela" e aparece em palavras como ', { foreign: 'jilet' }, ' (lâmina).'],
        [{ foreign: 'Y' }, ' não é uma vogal no turco: é a consoante /j/, como em ', { foreign: 'yok' }, ' (não há).'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Áudio ainda indisponível',
      text: 'Os sons descritos aqui são aproximações com o português e não substituem a pronúncia real. O áudio de referência será adicionado em uma próxima etapa. O Ğ, em especial, só se aprende bem ouvindo.',
    },
  ],
}
