import type { ChapterSource } from '../../../../components'
import type { ChapterContentData } from '../levels'
import { SIMPLE_SENTENCES, SPECIAL_LETTER_WORDS, SYLLABLE_DIVISIONS, SYLLABLE_STRUCTURES, VOWEL_WORDS } from './syllables'
import { SORTING_EXAMPLE, SOUND_VALUES, TURKISH_ALPHABET, VOWEL_TRAITS } from './letters'

const TDK: ChapterSource = {
  label: 'Türk Dil Kurumu — Ses, Harf ve Alfabe',
  url: 'https://tdk.gov.tr/icerik/yazim-kurallari/ses-harf-ve-alfabe/',
  role: 'to-verify',
}

const KETREZ: ChapterSource = {
  label: 'Ketrez, F. Nihan. A Student Grammar of Turkish. Cambridge University Press',
  url: 'https://www.cambridge.org/core/books/student-grammar-of-turkish/D0A828262BA02D073DC39FC155874B2B',
  role: 'to-verify',
}

const KETREZ_SPELLING: ChapterSource = {
  label: 'Ketrez, F. Nihan. A Student Grammar of Turkish, capítulo 39: Spelling and punctuation',
  url: 'https://www.cambridge.org/core/books/abs/student-grammar-of-turkish/spelling-and-punctuation/C92529F7721607703A83C410671B9F0A',
  role: 'to-verify',
}

const PLOS: ChapterSource = {
  label: 'Vowel dyslexia in Turkish: A window to the complex structure of the sublexical route. PLOS ONE',
  url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0249016',
  role: 'to-verify',
}

const YUNUS_EMRE: ChapterSource = {
  label: 'Yunus Emre Enstitüsü — materiais de ensino de turco',
  url: 'https://www.yee.org.tr/',
  role: 'to-verify',
}

const WIKIPEDIA: ChapterSource = {
  label: 'Turkish alphabet — Wikipedia (valores em IPA, regras do Ğ e do circunflexo)',
  url: 'https://en.wikipedia.org/wiki/Turkish_alphabet',
  role: 'supports',
}

export const ALPHABET_CHAPTER_1: ChapterContentData = {
  inReview: true,
  objective: 'Entender o que é um alfabeto e conhecer as características gerais do alfabeto turco moderno.',
  sources: [TDK, KETREZ],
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
          'Cinco letras turcas não existem no alfabeto português: ',
          { foreign: 'Ğ' },
          ', ',
          { foreign: 'I/ı' },
          ' (sem ponto), ',
          { foreign: 'Ö' },
          ', ',
          { foreign: 'Ş' },
          ' e ',
          { foreign: 'Ü' },
          '. O ',
          { foreign: 'Ç' },
          ' também chama atenção: em português ele aparece como "c com cedilha", mas no turco é uma letra própria, com som de "tch".',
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
  sources: [TDK, KETREZ],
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
        [{ foreign: letter.name, audio: true }],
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
  sources: [PLOS],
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
      title: 'Limite do áudio',
      text: 'Os sons de ö e ü não têm equivalente simples no português, e ler a descrição não basta para pronunciá-los bem. Ouça os exemplos mais de uma vez, mas lembre que a voz é sintética: para a pronúncia exata, compare com a fala de uma pessoa nativa.',
    },
  ],
}

export const ALPHABET_CHAPTER_4: ChapterContentData = {
  inReview: true,
  objective: 'Reconhecer as 21 consoantes turcas e identificar os sons que mais se afastam do que um falante de português espera.',
  sources: [KETREZ],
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
      title: 'Limite do áudio',
      text: 'Os sons descritos aqui são aproximações com o português e não substituem a pronúncia real. A voz dos exemplos é sintética; o Ğ, em especial, só se aprende bem ouvindo falantes nativos.',
    },
  ],
}

const LISTENING_WORDS = [
  { letter: 'C', word: 'cam', meaning: 'vidro' },
  { letter: 'Ç', word: 'çay', meaning: 'chá' },
  { letter: 'Ş', word: 'şeker', meaning: 'açúcar' },
  { letter: 'J', word: 'jilet', meaning: 'lâmina' },
  { letter: 'Ğ', word: 'dağ', meaning: 'montanha' },
  { letter: 'I/ı', word: 'ışık', meaning: 'luz' },
  { letter: 'İ/i', word: 'iş', meaning: 'trabalho' },
  { letter: 'Ö', word: 'göz', meaning: 'olho' },
  { letter: 'Ü', word: 'üç', meaning: 'três' },
]

const upper = (word: string) => word.toLocaleUpperCase('tr-TR')

export const ALPHABET_CHAPTER_5: ChapterContentData = {
  inReview: true,
  objective: 'Relacionar letras e sons, ler a transcrição fonética básica e conhecer os sons que o português não tem.',
  sources: [WIKIPEDIA, YUNUS_EMRE],
  blocks: [
    { type: 'heading', text: 'Letra, nome da letra e som' },
    {
      type: 'paragraph',
      text: ['São três coisas diferentes. A letra é o símbolo (', { foreign: 'Ş' }, '). O nome é como a chamamos (', { foreign: 'şe' }, '). O som é o que ela representa dentro de uma palavra (/ʃ/ em ', { foreign: 'şeker' }, ').'],
    },
    { type: 'heading', text: 'Noções de fonética e IPA' },
    {
      type: 'paragraph',
      text: 'A fonética estuda os sons da fala. Para escrever sons sem depender da ortografia, usamos o Alfabeto Fonético Internacional (IPA). Barras inclinadas, como /ʃ/, indicam o som que a letra representa. Colchetes, como [j], indicam uma pronúncia mais detalhada.',
    },
    {
      type: 'list',
      items: ['/ʃ/: o som de "ch" em "chuva".', '/tʃ/: o som de "tch" em "tchau".', '/dʒ/: o som de "dj" em "dia", em muitas variedades.', '/ʒ/: o som de "j" em "janela".', '/j/: o som de "i" em "iate".', '/ɯ/, /œ/, /y/: vogais sem equivalente simples no português.'],
    },
    { type: 'heading', text: 'O som de cada letra' },
    {
      type: 'table',
      caption: 'Sons das 29 letras do alfabeto turco',
      columns: ['Letra', 'IPA', 'Aproximação em português'],
      rows: TURKISH_ALPHABET.map((letter) => [[{ foreign: `${letter.upper}/${letter.lower}` }], SOUND_VALUES[letter.upper].ipa, SOUND_VALUES[letter.upper].approximation]),
    },
    { type: 'heading', text: 'Escute e repita' },
    {
      type: 'paragraph',
      text: 'As aproximações com o português ajudam a começar, mas não substituem ouvir. Toque no botão, escute a palavra e repita em voz alta, devagar. Depois repita de novo e compare.',
    },
    {
      type: 'table',
      caption: 'Palavras para ouvir e repetir',
      columns: ['Som', 'Palavra', 'Significado'],
      rows: LISTENING_WORDS.map((item) => [[{ foreign: item.letter }], [{ foreign: item.word, audio: true }], item.meaning]),
    },
    {
      type: 'callout',
      tone: 'danger',
      title: 'T e D antes de I',
      text: ['Em muitas variedades do português brasileiro, "ti" e "di" soam como "tchi" e "dji". No turco, ', { foreign: 'T' }, ' e ', { foreign: 'D' }, ' mantêm o som de /t/ e /d/ antes de qualquer vogal.'],
    },
    { type: 'heading', text: 'Vogais com lábios arredondados' },
    {
      type: 'paragraph',
      text: [
        { foreign: 'O' }, ', ', { foreign: 'Ö' }, ', ', { foreign: 'U' }, ' e ', { foreign: 'Ü' },
        ' são pronunciadas com os lábios arredondados. Para ',
        { foreign: 'Ü' }, ', diga "i" e, sem mexer a língua, arredonde os lábios. Para ',
        { foreign: 'Ö' }, ', diga "e" e faça o mesmo.',
      ],
    },
    { type: 'heading', text: 'O Ğ em diferentes contextos' },
    {
      type: 'paragraph',
      text: [{ foreign: 'Ğ' }, ' não é uma letra muda em todos os casos. Seu efeito depende de onde ela aparece:'],
    },
    {
      type: 'table',
      caption: 'Comportamento do Ğ por contexto',
      columns: ['Contexto', 'O que acontece', 'Exemplo'],
      rows: [
        ['Entre vogais, no início de uma sílaba', 'Não se pronuncia nenhuma consoante; as duas vogais ficam separadas por uma pequena pausa.', [{ foreign: 'soğan' }, ' (cebola), /so.an/']],
        ['Depois de e, no fim de uma sílaba', 'Soa como /j/, o "i" de "iate".', [{ foreign: 'eğri' }, ' (torto), /ej.ɾi/']],
        ['Nos demais casos', 'Alonga a vogal anterior.', [{ foreign: 'dağ' }, ' (montanha), /daː/']],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Variação de pronúncia',
      text: 'Esta é a pronúncia padrão. Em alguns dialetos, o Ğ pode ter um som próprio, e a fala de cada pessoa varia. Palavras de origem estrangeira também podem ter pronúncias particulares.',
    },
    { type: 'heading', text: 'Pronúncia isolada e dentro das palavras' },
    {
      type: 'paragraph',
      text: [
        'O nome da letra não diz como ela soa numa palavra. Além disso, ',
        { foreign: 'K' }, ', ', { foreign: 'G' }, ' e ', { foreign: 'L' },
        ' ficam mais palatais perto de vogais anteriores (e, i, ö, ü) e mais posteriores perto de vogais posteriores. É um detalhe que se aprende ouvindo.',
      ],
    },
    {
      type: 'example',
      foreign: 'kedi',
      translation: 'gato',
      focus: 'K/k',
      note: ['O ', { foreign: 'k' }, ' vem antes de uma vogal anterior e fica mais palatal.'],
    },
  ],
}

export const ALPHABET_CHAPTER_6: ChapterContentData = {
  inReview: true,
  objective: 'Escrever corretamente os caracteres turcos, converter maiúsculas e minúsculas e ordenar palavras em ordem alfabética.',
  sources: [WIKIPEDIA, TDK, KETREZ_SPELLING],
  blocks: [
    { type: 'heading', text: 'Maiúsculas e minúsculas' },
    {
      type: 'paragraph',
      text: ['A maiúscula de ', { foreign: 'i' }, ' é ', { foreign: 'İ' }, ', e a de ', { foreign: 'ı' }, ' é ', { foreign: 'I' }, '. As outras letras seguem as formas conhecidas.'],
    },
    {
      type: 'table',
      caption: 'Conversão entre maiúsculas e minúsculas',
      columns: ['Minúscula', 'Maiúscula', 'Tradução'],
      rows: [
        ['iş', 'trabalho'],
        ['ışık', 'luz'],
        ['şeker', 'açúcar'],
        ['çay', 'chá'],
        ['ağaç', 'árvore'],
        ['göz', 'olho'],
      ].map(([word, meaning]) => [[{ foreign: word }], [{ foreign: upper(word) }], meaning]),
    },
    {
      type: 'callout',
      tone: 'danger',
      title: 'Erro comum: I no lugar de İ',
      text: [
        'Escrever ',
        { foreign: 'IŞ' },
        ' em vez de ',
        { foreign: 'İŞ' },
        ' não é só um descuido visual: a minúscula de ',
        { foreign: 'IŞ' },
        ' seria ',
        { foreign: 'ış' },
        ', outra grafia. Programas devem converter com a localidade turca (tr-TR); a conversão padrão do português ou do inglês erra essas letras.',
      ],
    },
    { type: 'heading', text: 'Caracteres especiais' },
    {
      type: 'list',
      items: [
        [{ foreign: 'Ç/ç' }, ' e ', { foreign: 'Ş/ş' }, ': com cedilha, sempre. Sem ela, viram ', { foreign: 'C/c' }, ' e ', { foreign: 'S/s' }, ', que são outros sons.'],
        [{ foreign: 'Ğ/ğ' }, ': a maiúscula e a minúscula têm o pequeno arco. Nunca começa uma palavra.'],
        [{ foreign: 'Ö/ö' }, ' e ', { foreign: 'Ü/ü' }, ': os dois pontos são parte da letra, não enfeite.'],
        [{ foreign: 'I/ı' }, ' e ', { foreign: 'İ/i' }, ': o ponto distingue letras diferentes.'],
      ],
    },
    { type: 'heading', text: 'Ordem alfabética' },
    {
      type: 'paragraph',
      text: ['Em listas e dicionários, as letras especiais têm lugar próprio: ', { foreign: 'C' }, ' vem antes de ', { foreign: 'Ç' }, ', ', { foreign: 'G' }, ' antes de ', { foreign: 'Ğ' }, ', ', { foreign: 'I' }, ' antes de ', { foreign: 'İ' }, ', ', { foreign: 'O' }, ' antes de ', { foreign: 'Ö' }, ', ', { foreign: 'S' }, ' antes de ', { foreign: 'Ş' }, ' e ', { foreign: 'U' }, ' antes de ', { foreign: 'Ü' }, '.'],
    },
    {
      type: 'list',
      ordered: true,
      items: SORTING_EXAMPLE.map((word) => [{ foreign: word }]),
    },
    { type: 'heading', text: 'Q, W e X em palavras estrangeiras' },
    {
      type: 'paragraph',
      text: [{ foreign: 'Q' }, ', ', { foreign: 'W' }, ' e ', { foreign: 'X' }, ' não são letras do alfabeto turco. Aparecem em nomes próprios, marcas, siglas e palavras estrangeiras, e não entram na ordem alfabética padrão.'],
    },
    { type: 'heading', text: 'O circunflexo: â, î e û' },
    {
      type: 'paragraph',
      text: ['O circunflexo não cria letras novas: ', { foreign: 'â' }, ', ', { foreign: 'î' }, ' e ', { foreign: 'û' }, ' continuam sendo ', { foreign: 'a' }, ', ', { foreign: 'i' }, ' e ', { foreign: 'u' }, '. Ele aparece em usos específicos e não é usado livremente:'],
    },
    {
      type: 'list',
      items: [
        ['Indicar que ', { foreign: 'k' }, ', ', { foreign: 'g' }, ' ou ', { foreign: 'l' }, ' antes de ', { foreign: 'a' }, ' ou ', { foreign: 'u' }, ' tem som palatal.'],
        ['Distinguir palavras que seriam escritas igual: ', { foreign: 'kar' }, ' (neve) e ', { foreign: 'kâr' }, ' (lucro).'],
        ['Marcar vogal longa em empréstimos, principalmente do árabe e do persa.'],
        ['Aparecer em nomes próprios, como ', { foreign: 'Dilâçar' }, '.'],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Siga o TDK',
      text: 'Para saber se uma palavra específica leva circunflexo, consulte o Türk Dil Kurumu (TDK). Muitas palavras antigas perderam o sinal, então não o acrescente por conta própria.',
    },
    { type: 'heading', text: 'Teclados, fontes e codificação' },
    {
      type: 'list',
      items: [
        'Para escrever em turco, adicione o teclado turco ao sistema. Ele tem teclas próprias para ç, ş, ğ, ö, ü, ı e i.',
        'Em teclados sem essas teclas, não troque a letra por uma parecida (como c no lugar de ç): troque o teclado ou copie a letra certa.',
        'Use textos em UTF-8 e fontes que tenham esses caracteres. Se aparecer um quadrado ou um ponto de interrogação, a fonte ou a codificação está errada.',
      ],
    },
  ],
}

const dotted = (syllables: string[]) => syllables.join(' · ')

export const ALPHABET_CHAPTER_7: ChapterContentData = {
  inReview: true,
  objective: 'Usar o que você aprendeu sobre letras e sons para dividir palavras em sílabas e ler palavras e frases simples.',
  sources: [PLOS],
  blocks: [
    { type: 'heading', text: 'O que é uma sílaba' },
    {
      type: 'paragraph',
      text: 'Sílaba é um grupo de sons pronunciado de uma vez. Em turco, toda sílaba tem uma vogal, e só uma. Por isso, uma palavra tem tantas sílabas quanto vogais.',
    },
    {
      type: 'example',
      foreign: 'Türkiye',
      translation: 'Turquia',
      focus: 'três vogais, três sílabas',
      note: ['Separada em sílabas: Tür-ki-ye. As vogais são ', { foreign: 'ü' }, ', ', { foreign: 'i' }, ' e ', { foreign: 'e' }, '.'],
    },
    { type: 'heading', text: 'Estruturas de sílaba frequentes' },
    {
      type: 'table',
      caption: 'Estruturas de sílaba frequentes',
      columns: ['Estrutura', 'Composição', 'Exemplo', 'Significado'],
      rows: SYLLABLE_STRUCTURES.map((item) => [item.pattern, item.description, [{ foreign: item.example.word }], item.example.meaning]),
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Nem toda palavra segue um único padrão',
      text: ['Essas são as estruturas mais comuns, não uma regra para todas as palavras. Palavras de origem estrangeira podem começar com duas consoantes, como ', { foreign: 'spor' }, ' (esporte), algo raro em palavras turcas de origem.'],
    },
    { type: 'heading', text: 'Como separar em sílabas' },
    {
      type: 'list',
      items: [
        'Cada vogal forma o centro de uma sílaba.',
        'Uma consoante entre duas vogais vai para a sílaba da segunda vogal.',
        'Quando há duas consoantes entre vogais, elas se separam, uma em cada sílaba.',
        'Duas vogais seguidas ficam em sílabas diferentes: não existem ditongos na escrita.',
      ],
    },
    {
      type: 'table',
      caption: 'Separação silábica em exemplos',
      columns: ['Palavra', 'Sílabas', 'Significado'],
      rows: SYLLABLE_DIVISIONS.map((item) => [[{ foreign: item.word, audio: true }], [{ foreign: dotted(item.syllables) }], item.meaning]),
    },
    { type: 'heading', text: 'Leitura progressiva' },
    {
      type: 'paragraph',
      text: 'Comece por palavras curtas e familiares e vá aumentando. Para ler uma palavra, leia letra por letra, junte em sílabas e depois pronuncie a palavra inteira.',
    },
    {
      type: 'table',
      caption: 'Uma palavra com cada vogal',
      columns: ['Vogal', 'Palavra', 'Sílabas', 'Significado'],
      rows: VOWEL_WORDS.map((item) => [[{ foreign: item.vowel }], [{ foreign: item.example.word, audio: true }], [{ foreign: dotted(item.example.syllables) }], item.example.meaning]),
    },
    {
      type: 'table',
      caption: 'Palavras com letras especiais',
      columns: ['Letra', 'Palavra', 'Sílabas', 'Significado'],
      rows: SPECIAL_LETTER_WORDS.map((item) => [[{ foreign: item.letter }], [{ foreign: item.example.word, audio: true }], [{ foreign: dotted(item.example.syllables) }], item.example.meaning]),
    },
    { type: 'heading', text: 'Frases muito simples' },
    {
      type: 'list',
      items: SIMPLE_SENTENCES.map((sentence) => [{ foreign: sentence.text, audio: true }, ' — ', sentence.meaning]),
    },
    { type: 'heading', text: 'Grafia e pronúncia na leitura' },
    {
      type: 'paragraph',
      text: 'A escrita turca é bastante regular: ao ler, você pode confiar nas letras e nos sons dos capítulos anteriores. Cuidado com as armadilhas: I sem ponto e İ com ponto, C e Ç, S e Ş, e o Ğ, que alonga a vogal anterior em palavras como dağ.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'O que este capítulo não cobre',
      text: 'Acentuação das palavras e harmonia vocálica não fazem parte deste capítulo. Elas aparecem em livros mais adiante.',
    },
  ],
}
