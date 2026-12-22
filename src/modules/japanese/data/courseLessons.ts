import { JAPANESE_LESSONS } from './lessons'
import type { LessonVocabularyItem } from './lessons'
import { JAPANESE_N4_COURSE_LESSONS } from './courseLessonsN4'
import type { JapaneseJlptLevel } from './curriculum'

export interface JapaneseCourseKanjiFocus {
  character: string
  reading: string
  meaning: string
  components: string[]
  contextExample: string
  mnemonic: string
}

export interface JapaneseCourseLesson {
  id: string
  unitId: string
  level: JapaneseJlptLevel
  order: number
  title: string
  topic: string
  objective: string
  passage: string
  translation: string
  vocabulary: LessonVocabularyItem[]
  grammarPattern: string
  grammarExplanation: string
  grammarExamples: { japanese: string; portuguese: string }[]
  recallQuestion: string
  recallOptions: { id: string; label: string }[]
  recallAnswer: string
  recallExplanation: string
  productionPrompt: string
  productionModel: string
  productionCriteria: string[]
  speakingPrompt: string
  speakingExample: string
  kanjiFocus?: JapaneseCourseKanjiFocus[]
}

const lesson = (content: Omit<JapaneseCourseLesson, 'level'>): JapaneseCourseLesson => ({
  ...content,
  level: 'N5',
})

const greetings = lesson({
  id: 'n5-greetings-and-sounds', unitId: 'n5-first-steps', order: 1,
  title: 'Cumprimentar e começar uma conversa', topic: 'Primeiros contatos',
  objective: 'Reconhecer saudações comuns e escolher uma expressão simples para iniciar uma conversa.',
  passage: 'あさです。\nせんせい：おはようございます。\nがくせい：おはようございます。',
  translation: 'É de manhã. Professor(a): Bom dia. Estudante: Bom dia.',
  vocabulary: [
    { id: 'asa', japanese: 'あさ', reading: 'あさ', meaning: 'manhã', example: 'あさ、べんきょうします。' },
    { id: 'sensei', japanese: 'せんせい', reading: 'せんせい', meaning: 'professor(a)', example: 'せんせい、おはようございます。' },
    { id: 'gakusei', japanese: 'がくせい', reading: 'がくせい', meaning: 'estudante', example: 'わたしは がくせいです。' },
  ],
  grammarPattern: 'Expressões fixas de cumprimento',
  grammarExplanation: 'Saudações são expressões usadas como um todo. おはようございます é comum pela manhã; こんにちは é usado durante o dia. O contexto e a relação entre as pessoas influenciam a escolha.',
  grammarExamples: [
    { japanese: 'おはようございます。', portuguese: 'Bom dia. (forma polida)' },
    { japanese: 'こんにちは。', portuguese: 'Olá / boa tarde.' },
    { japanese: 'ありがとうございます。', portuguese: 'Muito obrigado(a).' },
  ],
  recallQuestion: 'Qual cumprimento aparece na conversa pela manhã?',
  recallOptions: [
    { id: 'ohayou', label: 'おはようございます。' },
    { id: 'konnichiwa', label: 'こんにちは。' },
    { id: 'oyasumi', label: 'おやすみなさい。' },
  ],
  recallAnswer: 'ohayou',
  recallExplanation: 'A cena acontece de manhã. おはようございます é a saudação polida usada nesse período.',
  productionPrompt: 'Escreva uma saudação que você usaria ao encontrar seu professor pela manhã.',
  productionModel: 'おはようございます。',
  productionCriteria: ['Escolheu uma expressão adequada ao período do dia.', 'Escreveu a expressão em japonês.'],
  speakingPrompt: 'Leia as duas falas em voz alta, alternando entre professor e estudante. Imite o ritmo sem acelerar.',
  speakingExample: 'おはようございます。',
  kanjiFocus: [{ character: '日', reading: 'ひ／にち', meaning: 'sol; dia', components: ['Pictograma simples do sol, usado também no radical 日.'], contextExample: '日よう日（にちようび）', mnemonic: 'Pense no contorno como o disco do sol. A leitura e o significado dependem da palavra em que o kanji aparece.' }],
})

const classroomPhrases = lesson({
  id: 'n5-classroom-phrases', unitId: 'n5-first-steps', order: 2,
  title: 'Pedir ajuda e ouvir de novo', topic: 'Japonês para aprender japonês',
  objective: 'Pedir repetição e perguntar como dizer uma palavra quando não entende.',
  passage: 'A：すみません。もういちど、おねがいします。\nB：はい。\nA：これは にほんごで なんと いいますか。',
  translation: 'A: Com licença. Mais uma vez, por favor. B: Claro. A: Como se diz isto em japonês?',
  vocabulary: [
    { id: 'sumimasen', japanese: 'すみません', reading: 'すみません', meaning: 'com licença; desculpe', example: 'すみません、もういちど。' },
    { id: 'mouichido', japanese: 'もういちど', reading: 'もういちど', meaning: 'mais uma vez', example: 'もういちど、おねがいします。' },
    { id: 'nihongo', japanese: 'にほんご', reading: 'にほんご', meaning: 'língua japonesa', example: 'にほんごを べんきょうします。' },
  ],
  grammarPattern: 'Frases úteis como blocos; pergunta com か',
  grammarExplanation: 'No início, vale aprender algumas frases inteiras para manter a conversa. すみません chama a atenção com educação; もういちどお願いします pede repetição. Na pergunta これは にほんごで なんと いいますか, か aparece no final para marcar uma pergunta polida. Você pode usar a frase inteira e também reconhecer essa função de か.',
  grammarExamples: [
    { japanese: 'もういちど、おねがいします。', portuguese: 'Mais uma vez, por favor.' },
    { japanese: 'これは にほんごで なんと いいますか。', portuguese: 'Como se diz isto em japonês?' },
  ],
  recallQuestion: 'Qual frase pede que a outra pessoa repita?',
  recallOptions: [
    { id: 'repeat', label: 'もういちど、おねがいします。' },
    { id: 'thanks', label: 'ありがとうございます。' },
    { id: 'goodbye', label: 'さようなら。' },
  ],
  recallAnswer: 'repeat',
  recallExplanation: 'もういちど significa “mais uma vez”; おねがいします torna o pedido educado.',
  productionPrompt: 'Imagine que você não entendeu uma instrução. Escreva um pedido curto para ouvir novamente.',
  productionModel: 'すみません。もういちど、おねがいします。',
  productionCriteria: ['Incluiu uma expressão para chamar a atenção.', 'Pediu repetição de modo educado.'],
  speakingPrompt: 'Faça um mini roleplay: peça repetição e depois pergunte como se diz “livro” em japonês.',
  speakingExample: 'すみません。もういちど、おねがいします。これは にほんごで なんと いいますか。',
})

const selfIntroduction = lesson({
  id: 'n5-self-introduction', unitId: 'n5-self-introductions', order: 3,
  title: 'Dizer seu nome e de onde vem', topic: 'Sobre mim',
  objective: 'Fazer uma apresentação curta com nome e país de origem.',
  passage: 'A：はじめまして。わたしは マリアです。ブラジルから きました。\nB：はじめまして。けんです。',
  translation: 'A: Prazer em conhecer você. Eu sou Maria. Venho do Brasil. B: Prazer em conhecer você. Sou Ken.',
  vocabulary: [
    { id: 'hajimemashite', japanese: 'はじめまして', reading: 'はじめまして', meaning: 'prazer em conhecer', example: 'はじめまして。マリアです。' },
    { id: 'watashi', japanese: 'わたし', reading: 'わたし', meaning: 'eu', example: 'わたしは がくせいです。' },
    { id: 'kimasu', japanese: 'きます', reading: 'きます', meaning: 'vir', example: 'ブラジルから きました。' },
  ],
  grammarPattern: 'N1 は N2 です',
  grammarExplanation: 'A partícula は marca o assunto da frase e, neste uso, é pronunciada “wa”. Em わたしは マリアです, o assunto é “eu” e a informação é “Maria”. から marca o ponto de origem; きました é a forma passada polida de “vir”.',
  grammarExamples: [
    { japanese: 'わたしは マリアです。', portuguese: 'Eu sou Maria.' },
    { japanese: 'ブラジルから きました。', portuguese: 'Vim / venho do Brasil.' },
    { japanese: 'けんさんは がくせいです。', portuguese: 'O Ken é estudante.' },
  ],
  recallQuestion: 'Como Maria informa de onde veio?',
  recallOptions: [
    { id: 'from', label: 'ブラジルから きました。' },
    { id: 'live', label: 'ブラジルに すんでいます。' },
    { id: 'go', label: 'ブラジルへ いきます。' },
  ],
  recallAnswer: 'from',
  recallExplanation: 'A expressão からきました indica origem: literalmente, “vim de”.',
  productionPrompt: 'Escreva uma apresentação com seu nome e país. Use seu nome em katakana se souber escrevê-lo.',
  productionModel: 'はじめまして。わたしは [nome] です。[país] から きました。',
  productionCriteria: ['Usou は para apresentar o assunto.', 'Usou です para se identificar.', 'Indicou origem com から.'],
  speakingPrompt: 'Pratique a apresentação em voz alta duas vezes: primeiro acompanhando o modelo, depois sem olhar.',
  speakingExample: 'はじめまして。わたしは マリアです。ブラジルから きました。',
  kanjiFocus: [{ character: '人', reading: 'ひと／じん／にん', meaning: 'pessoa', components: ['Forma pictográfica associada a uma pessoa em pé.'], contextExample: '日本人（にほんじん）', mnemonic: 'Imagine duas pernas sustentando uma pessoa. Esta é uma pista visual; a leitura muda conforme a palavra.' }],
})

const askAboutPeople = lesson({
  id: 'n5-ask-about-people', unitId: 'n5-self-introductions', order: 4,
  title: 'Perguntar nome e origem', topic: 'Conhecer alguém',
  objective: 'Fazer e responder perguntas simples sobre nome e país.',
  passage: 'A：おなまえは？\nB：アナです。ブラジルからです。\nA：わたしも ブラジルからです。',
  translation: 'A: Qual é seu nome? B: Sou Ana. Sou do Brasil. A: Eu também sou do Brasil.',
  vocabulary: [
    { id: 'namae', japanese: 'なまえ', reading: 'なまえ', meaning: 'nome', example: 'おなまえは？' },
    { id: 'kuni', japanese: 'くに', reading: 'くに', meaning: 'país', example: 'くには ブラジルです。' },
    { id: 'mo', japanese: 'も', reading: 'も', meaning: 'também', example: 'わたしも がくせいです。' },
  ],
  grammarPattern: 'Perguntas com か; adição com も',
  grammarExplanation: 'Coloque か no fim de uma frase para formar uma pergunta polida. も substitui は quando a informação vale “também” para outra pessoa. Em conversas, おなまえは？ é uma pergunta curta e natural.',
  grammarExamples: [
    { japanese: 'アナさんは がくせいですか。', portuguese: 'A Ana é estudante?' },
    { japanese: 'はい、がくせいです。', portuguese: 'Sim, sou estudante.' },
    { japanese: 'わたしも ブラジルからです。', portuguese: 'Eu também sou do Brasil.' },
  ],
  recallQuestion: 'O que a partícula も comunica na última fala?',
  recallOptions: [
    { id: 'also', label: 'Que a pessoa também é do Brasil.' },
    { id: 'question', label: 'Que a frase é uma pergunta.' },
    { id: 'origin', label: 'Que a pessoa está indo ao Brasil.' },
  ],
  recallAnswer: 'also',
  recallExplanation: 'も adiciona uma informação equivalente: “eu também”. A pergunta, por sua vez, costuma terminar com か.',
  productionPrompt: 'Escreva uma pergunta para saber se outra pessoa é estudante e uma resposta afirmativa.',
  productionModel: 'がくせいですか。はい、がくせいです。',
  productionCriteria: ['Terminou a pergunta com か.', 'Respondeu com uma frase polida em です.'],
  speakingPrompt: 'Faça as duas partes de um diálogo: pergunte o nome e depois diga que você também é estudante.',
  speakingExample: 'おなまえは？ わたしも がくせいです。',
  kanjiFocus: [{ character: '名', reading: 'な／めい', meaning: 'nome', components: ['夕 (entardecer) + 口 (boca), como componentes visuais.'], contextExample: '名前（なまえ）', mnemonic: 'Use “dizer o nome em voz alta” como associação visual. É um mnemônico, não uma explicação da origem histórica do kanji.' }],
})

const identifyObjects = lesson({
  id: 'n5-identify-objects', unitId: 'n5-people-things-and-numbers', order: 5,
  title: 'Identificar objetos', topic: 'O que é isto?',
  objective: 'Apontar objetos próximos e perguntar o que são.',
  passage: 'A：これは なんですか。\nB：それは ほんです。\nA：あれは なんですか。\nB：あれは かばんです。',
  translation: 'A: O que é isto? B: Isso é um livro. A: O que é aquilo? B: Aquilo é uma bolsa.',
  vocabulary: [
    { id: 'kore', japanese: 'これ', reading: 'これ', meaning: 'isto; este objeto perto de quem fala', example: 'これは ほんです。' },
    { id: 'sore', japanese: 'それ', reading: 'それ', meaning: 'isso; objeto perto de quem ouve', example: 'それは かさです。' },
    { id: 'hon', japanese: 'ほん', reading: 'ほん', meaning: 'livro', example: 'これは わたしの ほんです。' },
  ],
  grammarPattern: 'これ・それ・あれ + は',
  grammarExplanation: 'これ aponta algo perto de quem fala; それ, perto de quem ouve; あれ, longe dos dois. Com substantivo depois, use この・その・あの: このほん (este livro). は marca o assunto e é pronunciada “wa”.',
  grammarExamples: [
    { japanese: 'これは ほんです。', portuguese: 'Isto é um livro.' },
    { japanese: 'その かばんは わたしのです。', portuguese: 'Essa bolsa é minha.' },
  ],
  recallQuestion: 'A bolsa está longe das duas pessoas. Qual demonstrativo aparece?',
  recallOptions: [
    { id: 'are', label: 'あれ' },
    { id: 'kore', label: 'これ' },
    { id: 'sore', label: 'それ' },
  ],
  recallAnswer: 'are',
  recallExplanation: 'あれ aponta para algo distante de quem fala e de quem ouve.',
  productionPrompt: 'Escolha um objeto perto de você e escreva uma frase usando これは…です.',
  productionModel: 'これは ほんです。',
  productionCriteria: ['Usou これ para algo perto de quem fala.', 'Usou は e terminou com です.'],
  speakingPrompt: 'Aponte para um objeto perto de você e faça a pergunta. Depois responda como se outra pessoa estivesse perto do objeto.',
  speakingExample: 'これは なんですか。これは ほんです。',
})

const numbersAndPrices = lesson({
  id: 'n5-numbers-and-prices', unitId: 'n5-people-things-and-numbers', order: 6,
  title: 'Números e preços simples', topic: 'Comprar algo',
  objective: 'Perguntar o preço de um item e compreender uma resposta curta.',
  passage: 'A：この ペンは いくらですか。\nB：ひゃくごじゅうえんです。\nA：じゃあ、これを ください。',
  translation: 'A: Quanto custa esta caneta? B: Custa 150 ienes. A: Então, vou levar esta, por favor.',
  vocabulary: [
    { id: 'pen', japanese: 'ペン', reading: 'ペン', meaning: 'caneta', example: 'この ペンは いくらですか。' },
    { id: 'ikura', japanese: 'いくら', reading: 'いくら', meaning: 'quanto; qual o preço', example: 'これは いくらですか。' },
    { id: 'en', japanese: 'えん', reading: 'えん', meaning: 'iene; moeda japonesa', example: 'ひゃくごじゅうえんです。' },
  ],
  grammarPattern: 'この + substantivo; いくらですか',
  grammarExplanation: 'この sempre vem antes de um substantivo: このペン (esta caneta). Para perguntar o preço, use いくらですか. Em japonês, a unidade えん vem depois do número.',
  grammarExamples: [
    { japanese: 'この ほんは いくらですか。', portuguese: 'Quanto custa este livro?' },
    { japanese: 'さんびゃくえんです。', portuguese: 'Custa 300 ienes.' },
  ],
  recallQuestion: 'Qual palavra pergunta o preço?',
  recallOptions: [
    { id: 'ikura', label: 'いくら' },
    { id: 'doko', label: 'どこ' },
    { id: 'nani', label: 'なに' },
  ],
  recallAnswer: 'ikura',
  recallExplanation: 'いくら pergunta “quanto custa?”. どこ pergunta lugar e なに pergunta “o que?”.',
  productionPrompt: 'Imagine que a caneta custa 200 ienes. Escreva a pergunta e uma resposta curta.',
  productionModel: 'この ペンは いくらですか。にひゃくえんです。',
  productionCriteria: ['Usou いくらですか para perguntar o preço.', 'Colocou えん depois do número.'],
  speakingPrompt: 'Pratique a conversa como cliente e atendente. Diga os números com calma e repita o preço sem ler.',
  speakingExample: 'この ペンは いくらですか。にひゃくえんです。',
  kanjiFocus: [{ character: '円', reading: 'えん', meaning: 'iene; círculo', components: ['Forma simplificada do kanji 圓; aqui, aprenda como uma unidade de dinheiro.'], contextExample: '百五十円（ひゃくごじゅうえん）', mnemonic: 'Associe 円 ao símbolo de moeda em etiquetas de preço. A forma atual é simplificada; o mnemônico não explica a história do caractere.' }],
})

const dailyRoutine = lesson({
  id: 'n5-time-and-daily-routine', unitId: 'n5-routines-and-time', order: 7,
  title: 'Falar de horários e rotina', topic: 'Meu dia',
  objective: 'Dizer a que horas faz uma atividade cotidiana e compreender uma rotina curta.',
  passage: 'わたしは まいあさ しちじに おきます。\nはちじに がっこうへ いきます。\nあさごはんは たべません。',
  translation: 'Eu acordo às sete todas as manhãs. Vou à escola às oito. Não tomo café da manhã.',
  vocabulary: [
    { id: 'maiasa', japanese: 'まいあさ', reading: 'まいあさ', meaning: 'todas as manhãs', example: 'まいあさ、しちじに おきます。' },
    { id: 'shichiji', japanese: 'しちじ', reading: 'しちじ', meaning: 'sete horas', example: 'しちじに おきます。' },
    { id: 'okimasu', japanese: 'おきます', reading: 'おきます', meaning: 'acordar; levantar-se', example: 'まいあさ、しちじに おきます。' },
    { id: 'gakkou', japanese: 'がっこう', reading: 'がっこう', meaning: 'escola', example: 'はちじに がっこうへ いきます。' },
    { id: 'ikimasu', japanese: 'いきます', reading: 'いきます', meaning: 'ir', example: 'がっこうへ いきます。' },
    { id: 'asagohan', japanese: 'あさごはん', reading: 'あさごはん', meaning: 'café da manhã', example: 'あさごはんは たべません。' },
    { id: 'tabemasu', japanese: 'たべます', reading: 'たべます', meaning: 'comer', example: 'あさごはんは たべません。' },
  ],
  grammarPattern: 'Horário com に; verbos polidos em ます／ません',
  grammarExplanation: 'A partícula に marca o horário em que uma ação acontece: しちじに. Verbos em ます descrevem ações no presente ou rotina; ません forma a negativa polida. Em japonês, o verbo costuma vir no fim da frase.',
  grammarExamples: [
    { japanese: 'ろくじに おきます。', portuguese: 'Acordo às seis.' },
    { japanese: 'コーヒーを のみます。', portuguese: 'Bebo café.' },
    { japanese: 'あさごはんを たべません。', portuguese: 'Não tomo café da manhã.' },
  ],
  recallQuestion: 'A que horas a pessoa acorda?',
  recallOptions: [
    { id: 'seven', label: 'Às sete.' },
    { id: 'eight', label: 'Às oito.' },
    { id: 'nine', label: 'Às nove.' },
  ],
  recallAnswer: 'seven',
  recallExplanation: 'A primeira frase diz しちじに おきます: acorda às sete. A ida à escola acontece às oito.',
  productionPrompt: 'Escreva duas frases sobre sua manhã: uma com horário e uma com algo que você faz ou não faz.',
  productionModel: 'ろくじに おきます。コーヒーを のみます。',
  productionCriteria: ['Usou に depois do horário.', 'Colocou o verbo no fim.', 'Usou ません se escreveu uma ação negativa.'],
  speakingPrompt: 'Responda em voz alta: a que horas você acorda? O que faz depois?',
  speakingExample: 'しちじに おきます。それから、あさごはんを たべます。',
  kanjiFocus: [{ character: '時', reading: 'じ／とき', meaning: 'hora; tempo', components: ['日 (sol/dia) + 寺 (componente fonético na história do caractere).'], contextExample: '七時（しちじ）', mnemonic: 'Para lembrar, associe o sol no templo à passagem do tempo. É um recurso de memória, não uma tradução literal dos componentes.' }],
})

const foodPreferences = lesson({
  id: 'n5-food-preferences', unitId: 'n5-food-and-requests', order: 9,
  title: 'Dizer do que gosta', topic: 'Comida e preferências',
  objective: 'Perguntar e responder sobre preferências alimentares.',
  passage: 'A：うどんが すきですか。\nB：はい、すきです。さかなは あまり すきじゃありません。',
  translation: 'A: Você gosta de udon? B: Sim, gosto. Não gosto muito de peixe.',
  vocabulary: [
    { id: 'udon', japanese: 'うどん', reading: 'うどん', meaning: 'udon; macarrão grosso japonês', example: 'うどんが すきです。' },
    { id: 'sakana', japanese: 'さかな', reading: 'さかな', meaning: 'peixe', example: 'さかなを たべます。' },
    { id: 'suki', japanese: 'すき', reading: 'すき', meaning: 'de que gosta; favorito', example: 'おちゃが すきです。' },
  ],
  grammarPattern: 'N が好きです; contraste com は',
  grammarExplanation: '好き funciona como adjetivo-na. O item de que se gosta costuma vir com が: うどんが好きです. Para contrastar outro tema, は pode marcar esse tema: さかなは… “quanto a peixe…”.',
  grammarExamples: [
    { japanese: 'おちゃが すきです。', portuguese: 'Gosto de chá.' },
    { japanese: 'コーヒーは すきじゃありません。', portuguese: 'Não gosto de café.' },
    { japanese: 'なにが すきですか。', portuguese: 'Do que você gosta?' },
  ],
  recallQuestion: 'Qual partícula marca o alimento de que a pessoa gosta?',
  recallOptions: [
    { id: 'ga', label: 'が' },
    { id: 'ni', label: 'に' },
    { id: 'de', label: 'で' },
  ],
  recallAnswer: 'ga',
  recallExplanation: 'Na construção apresentada, o alimento de que se gosta vem seguido de が: うどんが好きです.',
  productionPrompt: 'Escreva uma frase sobre uma comida de que você gosta e outra sobre algo de que não gosta.',
  productionModel: 'すしが すきです。さかなは すきじゃありません。',
  productionCriteria: ['Usou が com 好き.', 'Usou uma forma negativa para expressar outra preferência.'],
  speakingPrompt: 'Pergunte a alguém do que gosta e responda usando uma comida diferente do exemplo.',
  speakingExample: 'なにが すきですか。うどんが すきです。',
  kanjiFocus: [{ character: '食', reading: 'たべる／しょく', meaning: 'comer; alimento', components: ['Aprenda o caractere como uma unidade nesta etapa; as partes internas não são apresentadas como tradução literal.'], contextExample: '食べます（たべます）', mnemonic: 'Imagine o kanji ao lado de um prato de comida para lembrar o verbo. É uma associação visual, não a origem histórica do caractere.' }],
})

const orderFood = lesson({
  id: 'n5-order-food', unitId: 'n5-food-and-requests', order: 10,
  title: 'Fazer um pedido simples', topic: 'No restaurante',
  objective: 'Pedir uma bebida ou comida de modo simples e educado.',
  passage: 'A：すみません。おちゃを ひとつ おねがいします。\nB：はい。\nA：うどんも ください。',
  translation: 'A: Com licença. Um chá, por favor. B: Claro. A: Udon também, por favor.',
  vocabulary: [
    { id: 'ocha', japanese: 'おちゃ', reading: 'おちゃ', meaning: 'chá', example: 'おちゃを のみます。' },
    { id: 'hitotsu', japanese: 'ひとつ', reading: 'ひとつ', meaning: 'um item; uma unidade', example: 'おちゃを ひとつ おねがいします。' },
    { id: 'onegai', japanese: 'おねがいします', reading: 'おねがいします', meaning: 'por favor; solicito', example: 'これを おねがいします。' },
  ],
  grammarPattern: 'Pedido com をください／お願いします',
  grammarExplanation: 'を marca o item sobre o qual a ação recai; nesse exemplo, a bebida pedida. ください e おねがいします podem acompanhar um pedido. ひとつ é uma contagem geral útil para um item; contadores específicos serão aprendidos aos poucos.',
  grammarExamples: [
    { japanese: 'みずを ください。', portuguese: 'Água, por favor.' },
    { japanese: 'コーヒーを ひとつ おねがいします。', portuguese: 'Um café, por favor.' },
  ],
  recallQuestion: 'Qual frase pede um chá?',
  recallOptions: [
    { id: 'tea', label: 'おちゃを おねがいします。' },
    { id: 'like', label: 'おちゃが すきです。' },
    { id: 'where', label: 'おちゃは どこですか。' },
  ],
  recallAnswer: 'tea',
  recallExplanation: 'おねがいします transforma o nome da bebida em um pedido educado.',
  productionPrompt: 'Escreva um pedido com uma bebida e uma quantidade. Use ひとつ para um item.',
  productionModel: 'みずを ひとつ おねがいします。',
  productionCriteria: ['Nomeou o item.', 'Usou を para marcar o item pedido.', 'Terminou com uma expressão de pedido.'],
  speakingPrompt: 'Simule um pedido no balcão. Comece chamando a atenção e diga o pedido sem traduzir palavra por palavra.',
  speakingExample: 'すみません。おちゃを ひとつ おねがいします。',
})

const family = lesson({
  id: 'n5-my-family', unitId: 'n5-family-home-and-location', order: 11,
  title: 'Falar da família', topic: 'Pessoas próximas',
  objective: 'Apresentar familiares e dizer informações simples sobre eles.',
  passage: 'わたしの かぞくは よにんです。\nちちと ははと あねと わたしです。\nあねは おおさかに すんでいます。',
  translation: 'Minha família tem quatro pessoas: meu pai, minha mãe, minha irmã mais velha e eu. Minha irmã mora em Osaka.',
  vocabulary: [
    { id: 'kazoku', japanese: 'かぞく', reading: 'かぞく', meaning: 'família', example: 'かぞくは よにんです。' },
    { id: 'chichi', japanese: 'ちち', reading: 'ちち', meaning: 'meu pai', example: 'ちちは せんせいです。' },
    { id: 'haha', japanese: 'はは', reading: 'はは', meaning: 'minha mãe', example: 'ははは ブラジルじんです。' },
    { id: 'ane', japanese: 'あね', reading: 'あね', meaning: 'minha irmã mais velha', example: 'あねは おおさかに すんでいます。' },
    { id: 'yonin', japanese: 'よにん', reading: 'よにん', meaning: 'quatro pessoas', example: 'かぞくは よにんです。' },
    { id: 'oosaka', japanese: 'おおさか', reading: 'おおさか', meaning: 'Osaka', example: 'おおさかに すんでいます。' },
    { id: 'sundeimasu', japanese: 'すんでいます', reading: 'すんでいます', meaning: 'mora; está morando', example: 'おおさかに すんでいます。' },
  ],
  grammarPattern: 'Posse com の; lista com と; moradia com に住んでいます',
  grammarExplanation: 'の liga dois substantivos e pode indicar relação: わたしのかぞく, “minha família”. と liga itens em uma lista: ちちと ははと あねと わたし, “meu pai, minha mãe, minha irmã e eu”. Para dizer onde alguém mora, use lugar + に + 住んでいます: おおさかに すんでいます.',
  grammarExamples: [
    { japanese: 'わたしの ともだちです。', portuguese: 'É meu/minha amigo(a).' },
    { japanese: 'ちちと ははと あねです。', portuguese: 'Meu pai, minha mãe e minha irmã mais velha.' },
    { japanese: 'あねは おおさかに すんでいます。', portuguese: 'Minha irmã mais velha mora em Osaka.' },
  ],
  recallQuestion: 'O que の faz em わたしのかぞく?',
  recallOptions: [
    { id: 'relation', label: 'Liga “eu” e “família”, indicando relação/posse.' },
    { id: 'place', label: 'Marca o lugar onde a família está.' },
    { id: 'question', label: 'Transforma a expressão em pergunta.' },
  ],
  recallAnswer: 'relation',
  recallExplanation: 'わたしのかぞく é “minha família”. と, por outro lado, liga os elementos da lista.',
  productionPrompt: 'Escreva uma frase curta sobre quem faz parte da sua família. Pode usar pessoas fictícias se preferir.',
  productionModel: 'わたしの かぞくは よにんです。ちちと ははと あねと わたしです。',
  productionCriteria: ['Usou の para relacionar substantivos.', 'Usou と para listar pessoas.'],
  speakingPrompt: 'Apresente duas pessoas de uma família imaginária. Diga quem são e uma informação simples sobre elas.',
  speakingExample: 'この人は わたしの ははです。',
  kanjiFocus: [{ character: '人', reading: 'ひと／にん／じん', meaning: 'pessoa; contador de pessoas', components: ['A forma lembra uma pessoa em pé. A leitura muda conforme a palavra e o contador.'], contextExample: '四人（よにん）', mnemonic: 'Pense em uma pessoa em pé para recordar a forma; pratique よにん como uma palavra completa, pois a leitura do contador é irregular.' }],
})

const homeLocation = lesson({
  id: 'n5-home-and-location', unitId: 'n5-family-home-and-location', order: 12,
  title: 'Dizer onde algo está', topic: 'Casa e localização',
  objective: 'Perguntar onde um objeto ou animal está e responder com uma posição simples.',
  passage: 'へやに つくえが あります。\nつくえの うえに ほんが あります。\nねこは いすの したに います。',
  translation: 'Há uma escrivaninha no quarto. Há um livro em cima da escrivaninha. O gato está embaixo da cadeira.',
  vocabulary: [
    { id: 'heya', japanese: 'へや', reading: 'へや', meaning: 'quarto; cômodo', example: 'へやに つくえが あります。' },
    { id: 'tsukue', japanese: 'つくえ', reading: 'つくえ', meaning: 'escrivaninha; mesa de estudo', example: 'つくえの うえに ほんが あります。' },
    { id: 'neko', japanese: 'ねこ', reading: 'ねこ', meaning: 'gato', example: 'ねこは いすの したに います。' },
    { id: 'ue', japanese: 'うえ', reading: 'うえ', meaning: 'em cima; acima', example: 'つくえの うえです。' },
    { id: 'shita', japanese: 'した', reading: 'した', meaning: 'embaixo; abaixo', example: 'いすの したに います。' },
  ],
  grammarPattern: 'あります／います + localização com に',
  grammarExplanation: 'あります é usado para existência/localização de objetos e plantas; います, para pessoas e animais. A posição costuma vir antes de に: つくえのうえに. の relaciona o objeto ao lugar: “em cima da escrivaninha”.',
  grammarExamples: [
    { japanese: 'へやに テレビが あります。', portuguese: 'Há uma televisão no quarto.' },
    { japanese: 'いぬは いえに います。', portuguese: 'O cachorro está em casa.' },
  ],
  recallQuestion: 'Qual verbo aparece para dizer que o gato está embaixo da cadeira?',
  recallOptions: [
    { id: 'imasu', label: 'います — para o gato, um animal.' },
    { id: 'arimasu', label: 'あります — usado para qualquer objeto ou animal.' },
    { id: 'desu', label: 'です — usado sempre que algo está em um lugar.' },
  ],
  recallAnswer: 'imasu',
  recallExplanation: 'Animais e pessoas usam います. Objetos e plantas usam あります.',
  productionPrompt: 'Descreva onde há um objeto e onde está uma pessoa ou animal.',
  productionModel: 'へやに つくえが あります。ねこは つくえの したに います。',
  productionCriteria: ['Usou あります para objeto.', 'Usou います para ser vivo.', 'Marcou a localização com に.'],
  speakingPrompt: 'Olhe ao redor e diga em voz alta onde estão dois objetos. Depois faça uma pergunta com どこですか.',
  speakingExample: 'ほんは どこですか。つくえの うえに あります。',
  kanjiFocus: [{ character: '上', reading: 'うえ／じょう', meaning: 'em cima; acima', components: ['Um traço curto está acima da linha de referência horizontal.'], contextExample: '机の上（つくえのうえ）', mnemonic: 'Use a linha como chão e o pequeno traço acima como indicação de “em cima”.' }, { character: '下', reading: 'した／か', meaning: 'embaixo; abaixo', components: ['Um traço curto está abaixo da linha de referência horizontal.'], contextExample: 'いすの下（いすのした）', mnemonic: 'A posição do pequeno traço abaixo da linha ajuda a lembrar “embaixo”.' }],
})

const townPlaces = lesson({
  id: 'n5-ask-about-places', unitId: 'n5-town-and-transport', order: 13,
  title: 'Perguntar e dar direções na cidade', topic: 'Na cidade',
  objective: 'Perguntar onde fica um lugar e compreender uma instrução curta para chegar até ele.',
  passage: 'A：すみません。としょかんは どこですか。\nB：まっすぐ いってください。としょかんは みぎに あります。\nA：ありがとうございます。',
  translation: 'A: Com licença. Onde fica a biblioteca? B: Siga reto, por favor. A biblioteca fica à direita. A: Muito obrigado(a).',
  vocabulary: [
    { id: 'toshokan', japanese: 'としょかん', reading: 'としょかん', meaning: 'biblioteca', example: 'としょかんは どこですか。' },
    { id: 'eki', japanese: 'えき', reading: 'えき', meaning: 'estação', example: 'えきの まえです。' },
    { id: 'mae', japanese: 'まえ', reading: 'まえ', meaning: 'frente; antes', example: 'えきの まえです。' },
    { id: 'massugu', japanese: 'まっすぐ', reading: 'まっすぐ', meaning: 'reto; em linha reta', example: 'まっすぐ いってください。' },
    { id: 'migi', japanese: 'みぎ', reading: 'みぎ', meaning: 'direita', example: 'としょかんは みぎに あります。' },
    { id: 'hidari', japanese: 'ひだり', reading: 'ひだり', meaning: 'esquerda', example: 'としょかんは ひだりに あります。' },
    { id: 'itte-kudasai', japanese: 'いってください', reading: 'いってください', meaning: 'vá, por favor; siga, por favor', example: 'まっすぐ いってください。' },
  ],
  grammarPattern: 'Pergunta com どこ; posições e instruções com てください',
  grammarExplanation: 'どこ pergunta “onde?”. Para indicar posição em relação a um lugar, use N の + posição: えきのまえ (em frente à estação), ぎんこうのとなり (ao lado do banco). Para dar uma instrução educada, use a forma て + ください: いってください significa “vá, por favor”. まっすぐ indica a direção; みぎ e ひだり indicam direita e esquerda.',
  grammarExamples: [
    { japanese: 'ぎんこうは どこですか。', portuguese: 'Onde fica o banco?' },
    { japanese: 'スーパーの となりです。', portuguese: 'Fica ao lado do supermercado.' },
    { japanese: 'まっすぐ いってください。', portuguese: 'Siga reto, por favor.' },
    { japanese: 'としょかんは みぎに あります。', portuguese: 'A biblioteca fica à direita.' },
  ],
  recallQuestion: 'Como a pessoa deve seguir para chegar à biblioteca?',
  recallOptions: [
    { id: 'straight-right', label: 'Seguir reto; a biblioteca fica à direita.' },
    { id: 'straight-left', label: 'Seguir reto; a biblioteca fica à esquerda.' },
    { id: 'front-station', label: 'A biblioteca fica em frente à estação.' },
  ],
  recallAnswer: 'straight-right',
  recallExplanation: 'まっすぐ いってください pede que a pessoa siga reto; みぎに あります informa que a biblioteca fica à direita.',
  productionPrompt: 'Escolha um lugar e dê uma instrução curta para chegar até ele. Use まっすぐ e indique se fica à direita ou à esquerda.',
  productionModel: 'としょかんは どこですか。まっすぐ いってください。みぎに あります。',
  productionCriteria: ['Deu uma instrução com てください.', 'Indicou uma direção e a posição do lugar.'],
  speakingPrompt: 'Imagine que alguém pergunta como chegar a um lugar conhecido. Oriente a pessoa usando uma direção simples.',
  speakingExample: 'えきは どこですか。まっすぐ いってください。ひだりに あります。',
  kanjiFocus: [
    { character: '駅', reading: 'えき', meaning: 'estação', components: ['Aprenda a forma junto da palavra que nomeia o local; os componentes serão estudados separadamente mais adiante.'], contextExample: '駅の前（えきのまえ）', mnemonic: 'Associe 駅 à estação que serve como ponto de referência no diálogo.' },
    { character: '前', reading: 'まえ／ぜん', meaning: 'frente; antes', components: ['Reconheça o caractere dentro da expressão de localização, sem tentar traduzir cada parte visual.'], contextExample: '駅の前（えきのまえ）', mnemonic: 'Ligue 前 à posição “em frente” e leia junto com o ponto de referência.' },
  ],
})

const transport = lesson({
  id: 'n5-transport-and-directions', unitId: 'n5-town-and-transport', order: 14,
  title: 'Falar de transporte e trajeto', topic: 'Como chegar?',
  objective: 'Dizer como se desloca e compreender um trajeto simples.',
  passage: 'A：がっこうまで どうやって いきますか。\nB：いえから がっこうまで バスで いきます。',
  translation: 'A: Como você chega à escola? B: Vou de ônibus de casa até a escola.',
  vocabulary: [
    { id: 'douyatte', japanese: 'どうやって', reading: 'どうやって', meaning: 'como; de que maneira', example: 'がっこうまで どうやって いきますか。' },
    { id: 'ie', japanese: 'いえ', reading: 'いえ', meaning: 'casa', example: 'いえから がっこうまで いきます。' },
    { id: 'gakkou', japanese: 'がっこう', reading: 'がっこう', meaning: 'escola', example: 'がっこうまで いきます。' },
    { id: 'basu', japanese: 'バス', reading: 'バス', meaning: 'ônibus', example: 'バスで いきます。' },
    { id: 'ikimasu', japanese: 'いきます', reading: 'いきます', meaning: 'ir', example: 'バスで がっこうへ いきます。' },
    { id: 'arukimasu', japanese: 'あるきます', reading: 'あるきます', meaning: 'caminhar', example: 'いえから えきまで あるきます。' },
  ],
  grammarPattern: 'Meio com で; percurso com から e まで',
  grammarExplanation: 'で pode marcar o meio de transporte: バスで行きます, “vou de ônibus”. から marca o ponto de partida e まで o destino/limite. Compare as três partes em いえから がっこうまで バスで いきます.',
  grammarExamples: [
    { japanese: 'バスで がっこうへ いきます。', portuguese: 'Vou à escola de ônibus.' },
    { japanese: 'いえから えきまで あるきます。', portuguese: 'Caminho de casa até a estação.' },
  ],
  recallQuestion: 'Qual partícula marca o meio de transporte em バスで行きます?',
  recallOptions: [
    { id: 'de', label: 'で' },
    { id: 'kara', label: 'から' },
    { id: 'made', label: 'まで' },
  ],
  recallAnswer: 'de',
  recallExplanation: 'で marca o meio usado para ir. から indica origem e まで indica até onde o trajeto vai.',
  productionPrompt: 'Escreva como você vai de um lugar a outro. Use um meio de transporte e, se puder, から e まで.',
  productionModel: 'いえから えきまで バスで いきます。',
  productionCriteria: ['Indicou o meio com で.', 'Usou から e まで para marcar o trajeto quando necessário.'],
  speakingPrompt: 'Pratique perguntar como chegar a um lugar e responder com um transporte conhecido.',
  speakingExample: 'どうやって いきますか。バスで いきます。',
  kanjiFocus: [{ character: '駅', reading: 'えき', meaning: 'estação', components: ['馬 e 尺 são componentes gráficos do caractere.'], contextExample: '駅まで あるきます。', mnemonic: 'Imagine que há um cavalo esperando junto à estação para lembrar a forma. É um mnemônico visual, não a origem nem o significado dos componentes.' }],
})

const hobbies = lesson({
  id: 'n5-hobbies-and-frequency', unitId: 'n5-free-time-and-past', order: 15,
  title: 'Falar do tempo livre', topic: 'Hobbies e rotina',
  objective: 'Dizer o que costuma fazer no tempo livre e perguntar sobre os interesses de alguém.',
  passage: 'A：やすみの日は なにを しますか。\nB：ときどき こうえんで サッカーを します。\nえいがも よく みます。',
  translation: 'A: O que você faz no dia de folga? B: Às vezes jogo futebol no parque. Também assisto a filmes com frequência.',
  vocabulary: [
    { id: 'yasumi', japanese: 'やすみ', reading: 'やすみ', meaning: 'folga; descanso', example: 'やすみの日に えいがを みます。' },
    { id: 'tokidoki', japanese: 'ときどき', reading: 'ときどき', meaning: 'às vezes', example: 'ときどき サッカーを します。' },
    { id: 'eiga', japanese: 'えいが', reading: 'えいが', meaning: 'filme', example: 'えいがを よく みます。' },
    { id: 'kouen', japanese: 'こうえん', reading: 'こうえん', meaning: 'parque', example: 'こうえんで サッカーを します。' },
    { id: 'yoku', japanese: 'よく', reading: 'よく', meaning: 'com frequência', example: 'えいがを よく みます。' },
  ],
  grammarPattern: 'Pergunta なにをしますか; frequência com ときどき／よく',
  grammarExplanation: 'なにをしますか pergunta “o que faz?”. Advérbios como ときどき (às vezes) e よく (com frequência) costumam aparecer antes do verbo. で indica o local em que a atividade acontece.',
  grammarExamples: [
    { japanese: 'こうえんで はしります。', portuguese: 'Corro no parque.' },
    { japanese: 'ときどき ほんを よみます。', portuguese: 'Às vezes leio um livro.' },
  ],
  recallQuestion: 'Com que frequência a pessoa joga futebol?',
  recallOptions: [
    { id: 'sometimes', label: 'Às vezes.' },
    { id: 'everyday', label: 'Todos os dias.' },
    { id: 'never', label: 'Nunca.' },
  ],
  recallAnswer: 'sometimes',
  recallExplanation: 'ときどき significa “às vezes”; よく, na frase seguinte, indica que assiste a filmes com frequência.',
  productionPrompt: 'Escreva duas frases sobre seu tempo livre. Inclua uma atividade e uma expressão de frequência.',
  productionModel: 'やすみの日は ときどき えいがを みます。よく おんがくを ききます。',
  productionCriteria: ['Incluiu uma atividade com を e verbo.', 'Usou um advérbio de frequência antes do verbo.'],
  speakingPrompt: 'Pergunte a alguém o que faz no dia de folga. Responda com uma atividade que realmente gosta ou invente uma.',
  speakingExample: 'やすみの日は なにを しますか。ときどき えいがを みます。',
  kanjiFocus: [{ character: '木', reading: 'き／もく', meaning: 'árvore; madeira', components: ['Pictograma estilizado de um tronco com galhos e raízes.'], contextExample: '木の ちかくで やすみます。', mnemonic: 'Visualize o traço central como tronco e os laterais como galhos.' }],
})

const pastWeekend = lesson({
  id: 'n5-past-weekend', unitId: 'n5-free-time-and-past', order: 16,
  title: 'Contar o que fez', topic: 'Ontem e no fim de semana',
  objective: 'Contar uma ação passada e dar uma impressão simples.',
  passage: 'きのう、ともだちと えいがを みました。\nそのあと、レストランで ごはんを たべました。\nうちでは テレビを みませんでした。\nとても おもしろかったです。',
  translation: 'Ontem, assisti a um filme com um amigo. Depois, comi em um restaurante. Em casa, não assisti à televisão. Foi muito interessante.',
  vocabulary: [
    { id: 'kinou', japanese: 'きのう', reading: 'きのう', meaning: 'ontem', example: 'きのう、べんきょうしました。' },
    { id: 'sonoato', japanese: 'そのあと', reading: 'そのあと', meaning: 'depois disso', example: 'そのあと、うちへ かえりました。' },
    { id: 'omoshiroi', japanese: 'おもしろい', reading: 'おもしろい', meaning: 'interessante; divertido', example: 'えいがは おもしろかったです。' },
    { id: 'tomodachi', japanese: 'ともだち', reading: 'ともだち', meaning: 'amigo(a)', example: 'ともだちと えいがを みました。' },
    { id: 'mimashita', japanese: 'みました', reading: 'みました', meaning: 'assisti; vi', example: 'えいがを みました。' },
    { id: 'mimasen-deshita', japanese: 'みませんでした', reading: 'みませんでした', meaning: 'não assisti; não vi', example: 'うちでは テレビを みませんでした。' },
  ],
  grammarPattern: 'Passado polido: ました／ませんでした; adjetivo い no passado',
  grammarExplanation: 'Para narrar uma ação concluída, ます muda para ました: みます → みました. Na negativa, ません muda para ませんでした: みません → みませんでした. Adjetivos terminados em い geralmente mudam い para かった: おもしろい → おもしろかった. O contexto mostra se a ação aconteceu ou não.',
  grammarExamples: [
    { japanese: 'きのう、ほんを よみました。', portuguese: 'Ontem, li um livro.' },
    { japanese: 'うちでは テレビを みませんでした。', portuguese: 'Em casa, não assisti à televisão.' },
    { japanese: 'たのしかったです。', portuguese: 'Foi divertido.' },
  ],
  recallQuestion: 'Qual forma diz que a pessoa não assistiu à televisão no passado?',
  recallOptions: [
    { id: 'past-negative', label: 'みませんでした' },
    { id: 'past-affirmative', label: 'みました' },
    { id: 'present-negative', label: 'みません' },
  ],
  recallAnswer: 'past-negative',
  recallExplanation: 'みませんでした é a negativa polida no passado: a pessoa não assistiu à televisão.',
  productionPrompt: 'Escreva duas frases sobre ontem: uma ação que fez e outra que não fez. Depois diga como foi.',
  productionModel: 'きのう、えいがを みました。うちでは テレビを みませんでした。おもしろかったです。',
  productionCriteria: ['Usou ました para uma ação passada.', 'Usou ませんでした para uma ação que não ocorreu.', 'Usou かったです para a impressão do adjetivo.'],
  speakingPrompt: 'Conte em voz alta uma atividade que fez ontem e outra que não fez. Depois acrescente uma impressão curta.',
  speakingExample: 'きのう、ともだちに あいました。テレビは みませんでした。たのしかったです。',
  kanjiFocus: [{ character: '日', reading: 'ひ／にち', meaning: 'dia; sol', components: ['Pictograma simples do sol; aparece em palavras de calendário.'], contextExample: '日曜日（にちようび）', mnemonic: 'A forma ajuda a reconhecer o kanji em datas; memorize a leitura dentro da palavra 日曜日.' }],
})

const invitations = lesson({
  id: 'n5-invitations', unitId: 'n5-plans-and-invitations', order: 17,
  title: 'Fazer um convite', topic: 'Combinar uma atividade',
  objective: 'Fazer um convite, aceitar ou propor outro dia e combinar um horário.',
  passage: 'A：どようびに いっしょに えいがを みませんか。\nB：すみません。どようびは ちょっと…。にちようびは だいじょうぶです。\nA：じゃあ、にちようびに あいましょう。',
  translation: 'A: Que tal assistirmos a um filme juntos no sábado? B: Desculpe, sábado é complicado… Domingo funciona para mim. A: Então, vamos nos encontrar no domingo.',
  vocabulary: [
    { id: 'isshoni', japanese: 'いっしょに', reading: 'いっしょに', meaning: 'juntos', example: 'いっしょに いきませんか。' },
    { id: 'doyoubi', japanese: 'どようび', reading: 'どようび', meaning: 'sábado', example: 'どようびに えいがを みませんか。' },
    { id: 'nichiyoubi', japanese: 'にちようび', reading: 'にちようび', meaning: 'domingo', example: 'にちようびは だいじょうぶです。' },
    { id: 'mimasenka', japanese: 'みませんか', reading: 'みませんか', meaning: 'quer assistir?; vamos assistir?', example: 'いっしょに えいがを みませんか。' },
    { id: 'chotto', japanese: 'ちょっと…', reading: 'ちょっと', meaning: 'um pouco; forma indireta de recusar ou indicar dificuldade', example: 'どようびは ちょっと…。' },
    { id: 'daijoubu', japanese: 'だいじょうぶ', reading: 'だいじょうぶ', meaning: 'estar bem; ser conveniente ou possível', example: 'にちようびは だいじょうぶです。' },
    { id: 'ii', japanese: 'いいですね', reading: 'いいですね', meaning: 'que bom; boa ideia', example: 'いいですね。いきましょう。' },
    { id: 'aimashou', japanese: 'あいましょう', reading: 'あいましょう', meaning: 'vamos nos encontrar', example: 'さんじに あいましょう。' },
  ],
  grammarPattern: 'Convite com ませんか; sugestão com ましょう; disponibilidade com は大丈夫です',
  grammarExplanation: 'V-ませんか é uma forma polida de convidar: “você gostaria de…?”. V-ましょう propõe uma ação compartilhada: “vamos…”. Para dizer que um dia não é conveniente sem recusar de forma direta, é comum responder どようびは ちょっと…。 Depois, indique uma alternativa: にちようびは だいじょうぶです.',
  grammarExamples: [
    { japanese: 'いっしょに こうえんへ いきませんか。', portuguese: 'Vamos ao parque juntos?' },
    { japanese: 'はい、いきましょう。', portuguese: 'Sim, vamos.' },
    { japanese: 'どようびは ちょっと…。にちようびは だいじょうぶです。', portuguese: 'Sábado é complicado… Domingo funciona para mim.' },
  ],
  recallQuestion: 'Qual forma é usada para fazer o convite?',
  recallOptions: [
    { id: 'invite', label: '見ませんか — “que tal assistir?”' },
    { id: 'statement', label: '見ました — “assisti.”' },
    { id: 'request', label: '見てください — “assista, por favor.”' },
  ],
  recallAnswer: 'invite',
  recallExplanation: 'ませんか transforma a proposta em um convite. ましょう aparece depois, ao combinar “vamos”.',
  productionPrompt: 'Convide alguém para uma atividade. Se o dia não funcionar, recuse com educação, proponha outro dia e combine um horário.',
  productionModel: 'どようびに おちゃを のみませんか。すみません。どようびは ちょっと…。にちようびは だいじょうぶです。じゃあ、ごご さんじに あいましょう。',
  productionCriteria: ['Fez o convite com ませんか.', 'Indicou um dia alternativo disponível.', 'Combinou o encontro com ましょう.'],
  speakingPrompt: 'Pratique os dois papéis: convide para uma atividade, responda aceitando ou proponha outro dia em que esteja disponível.',
  speakingExample: 'えいがを みませんか。すみません。どようびは ちょっと…。にちようびは だいじょうぶです。じゃあ、にちようびに あいましょう。',
  kanjiFocus: [{ character: '月', reading: 'つき／げつ／がつ', meaning: 'lua; mês', components: ['Pictograma estilizado da lua; também aparece em palavras de calendário.'], contextExample: '月曜日（げつようび）', mnemonic: 'Ligue a forma ao desenho de uma lua crescente e pratique a leitura dentro do nome do dia.' }],
})

const plansAndMessages = lesson({
  id: 'n5-plans-and-messages', unitId: 'n5-plans-and-invitations', order: 18,
  title: 'Ler uma mensagem de plano', topic: 'Calendário e mensagens',
  objective: 'Localizar data, horário e lugar em uma mensagem curta e responder de forma simples.',
  passage: 'メッセージ：\nにちようび、あさ10じに さくらこうえんへ いきます。\nともだちと あいます。\nA：なんじに あいますか。\nB：10じです。',
  translation: 'Mensagem: Domingo, às dez da manhã, vou ao Parque Sakura. Vou encontrar um amigo. A: A que horas vocês vão se encontrar? B: Às dez.',
  vocabulary: [
    { id: 'nichiyoubi', japanese: 'にちようび', reading: 'にちようび', meaning: 'domingo', example: 'にちようびに こうえんへ いきます。' },
    { id: 'asa', japanese: 'あさ', reading: 'あさ', meaning: 'manhã', example: 'あさ10じに あいます。' },
    { id: 'message', japanese: 'メッセージ', reading: 'メッセージ', meaning: 'mensagem', example: 'メッセージを よみます。' },
  ],
  grammarPattern: 'Data e horário em planos simples',
  grammarExplanation: 'A partícula に marca um horário específico. Para planos futuros, a forma polida ます também pode falar do futuro quando o contexto indica uma intenção ou agenda: 日曜日に行きます. Não é necessário conjugar um “tempo futuro” separado.',
  grammarExamples: [
    { japanese: 'ごご さんじに あいます。', portuguese: 'Vou me encontrar às três da tarde.' },
    { japanese: 'らいしゅう、こうえんへ いきます。', portuguese: 'Na próxima semana, vou ao parque.' },
  ],
  recallQuestion: 'A que horas a mensagem marca o encontro?',
  recallOptions: [
    { id: 'ten', label: 'Às dez da manhã.' },
    { id: 'three', label: 'Às três da tarde.' },
    { id: 'noon', label: 'Ao meio-dia.' },
  ],
  recallAnswer: 'ten',
  recallExplanation: 'A mensagem informa あさ10じ, dez horas da manhã.',
  productionPrompt: 'Escreva uma mensagem curta combinando um dia, um horário e um lugar.',
  productionModel: 'どようび、ごご さんじに えきで あいます。',
  productionCriteria: ['Incluiu um dia ou data.', 'Incluiu horário com に.', 'Indicou um lugar.'],
  speakingPrompt: 'Leia a mensagem em voz alta e responda sem olhar: quando e onde será o encontro?',
  speakingExample: 'にちようび、あさ10じに さくらこうえんで あいます。',
})

const readNotice = lesson({
  id: 'n5-read-a-notice', unitId: 'n5-integration-checkpoint', order: 19,
  title: 'Encontrar informações em um aviso', topic: 'Leitura funcional',
  objective: 'Localizar dia, hora e lugar em um aviso curto com vocabulário familiar.',
  passage: 'こうえんの おまつり\nにちようび　あさ10じから\nさくらこうえん\nおちゃと おかしが あります。',
  translation: 'Festival no parque. Domingo, a partir das dez da manhã. Parque Sakura. Haverá chá e doces.',
  vocabulary: [
    { id: 'matsuri', japanese: 'おまつり', reading: 'おまつり', meaning: 'festival', example: 'こうえんで おまつりが あります。' },
    { id: 'kara', japanese: 'から', reading: 'から', meaning: 'a partir de; de', example: 'あさ10じからです。' },
    { id: 'okashi', japanese: 'おかし', reading: 'おかし', meaning: 'doce; lanche', example: 'おちゃと おかしが あります。' },
  ],
  grammarPattern: 'Extrair informação de um texto curto',
  grammarExplanation: 'Nem toda leitura pede tradução palavra por palavra. Primeiro procure palavras que indiquem dia, horário, lugar e itens. から junto de um horário significa “a partir de”; と liga os itens de uma lista.',
  grammarExamples: [
    { japanese: 'あさ10じからです。', portuguese: 'É a partir das dez da manhã.' },
    { japanese: 'おちゃと おかしが あります。', portuguese: 'Há chá e doces.' },
  ],
  recallQuestion: 'O que o aviso diz que haverá no festival?',
  recallOptions: [
    { id: 'tea', label: 'Chá e doces.' },
    { id: 'books', label: 'Livros e canetas.' },
    { id: 'train', label: 'Ônibus e trens.' },
  ],
  recallAnswer: 'tea',
  recallExplanation: 'A última linha lista おちゃ (chá) e おかし (doces), ligados por と.',
  productionPrompt: 'Escreva um aviso de duas linhas para um encontro no parque com dia e horário.',
  productionModel: 'にちようびの ピクニック\nあさ10じから、さくらこうえん',
  productionCriteria: ['Indicou o dia.', 'Indicou o horário de início.', 'Indicou o lugar.'],
  speakingPrompt: 'Resuma o aviso em uma frase: diga quando e onde acontece.',
  speakingExample: 'にちようび、あさ10じから さくらこうえんで おまつりが あります。',
  kanjiFocus: [{ character: '水', reading: 'みず／すい', meaning: 'água', components: ['Pictograma de água fluindo.'], contextExample: '水曜日（すいようび）', mnemonic: 'Imagine água descendo em pequenos cursos. Leia o caractere em uma palavra conhecida para fixar outra leitura.' }],
})

const n5Checkpoint = lesson({
  id: 'n5-integrated-checkpoint', unitId: 'n5-integration-checkpoint', order: 20,
  title: 'Usar o japonês em uma situação completa', topic: 'Checkpoint N5',
  objective: 'Combinar apresentação, rotina, lugar e convite em tarefas curtas de leitura e produção.',
  passage: 'A：はじめまして。わたしは アナです。\nB：こんにちは、アナさん。\nA：まいあさ しちじに おきます。どようびに いっしょに こうえんへ いきませんか。\nB：いいですね。',
  translation: 'A: Prazer em conhecer você. Sou Ana. B: Olá, Ana. A: Acordo às sete todas as manhãs. Que tal irmos juntos ao parque no sábado? B: Boa ideia.',
  vocabulary: [
    { id: 'hajimemashite', japanese: 'はじめまして', reading: 'はじめまして', meaning: 'prazer em conhecer', example: 'はじめまして。アナです。' },
    { id: 'maiasa', japanese: 'まいあさ', reading: 'まいあさ', meaning: 'todas as manhãs', example: 'まいあさ しちじに おきます。' },
    { id: 'isshoni', japanese: 'いっしょに', reading: 'いっしょに', meaning: 'juntos', example: 'いっしょに こうえんへ いきませんか。' },
  ],
  grammarPattern: 'Combinar padrões familiares em contexto',
  grammarExplanation: 'Este checkpoint mistura padrões que já apareceram: apresentação com です, rotina com ます e horário com に, e convite com ませんか. Leia primeiro para entender a situação; depois localize a estrutura que ajuda a responder cada pergunta.',
  grammarExamples: [
    { japanese: 'わたしは アナです。', portuguese: 'Eu sou Ana.' },
    { japanese: 'しちじに おきます。', portuguese: 'Acordo às sete.' },
    { japanese: 'こうえんへ いきませんか。', portuguese: 'Vamos ao parque?' },
  ],
  recallQuestion: 'O que Ana propõe no sábado?',
  recallOptions: [
    { id: 'park', label: 'Ir ao parque juntas.' },
    { id: 'school', label: 'Ir à escola às sete.' },
    { id: 'restaurant', label: 'Jantar em um restaurante.' },
  ],
  recallAnswer: 'park',
  recallExplanation: 'A frase どようびに いっしょに こうえんへ いきませんか é um convite para ir ao parque juntas no sábado.',
  productionPrompt: 'Escreva uma apresentação curta, diga uma atividade da sua rotina e convide alguém para fazer algo.',
  productionModel: 'はじめまして。わたしは [nome] です。まいあさ [horário] に おきます。どようびに いっしょに [atividade] を しませんか。',
  productionCriteria: ['Incluiu uma apresentação com です.', 'Usou に com um horário.', 'Formulou um convite com ませんか.'],
  speakingPrompt: 'Faça a tarefa em voz alta sem ler o modelo. Se travar, retome a unidade indicada pelo padrão que faltou.',
  speakingExample: 'はじめまして。わたしは アナです。まいあさ しちじに おきます。どようびに いっしょに こうえんへ いきませんか。',
})

const oldMorningLesson = JAPANESE_LESSONS[0]
const morningRoutine = lesson({
  id: oldMorningLesson.id, unitId: 'n5-routines-and-time', order: 8,
  title: oldMorningLesson.title, topic: oldMorningLesson.topic,
  objective: 'Compreender a sequência de duas ações numa rotina e contar o que acontece antes e depois.',
  passage: oldMorningLesson.passage, translation: oldMorningLesson.translation,
  vocabulary: oldMorningLesson.vocabulary,
  grammarPattern: oldMorningLesson.grammarPattern,
  grammarExplanation: oldMorningLesson.grammarExplanation,
  grammarExamples: [{ japanese: oldMorningLesson.grammarExample, portuguese: 'Bebo água e depois caminho até a estação.' }],
  recallQuestion: oldMorningLesson.recallQuestion,
  recallOptions: oldMorningLesson.recallOptions,
  recallAnswer: oldMorningLesson.recallAnswer,
  recallExplanation: 'Depois de beber água, a pessoa caminha até a estação: みずを のんで、えきまで あるきます。',
  productionPrompt: 'Escreva duas ações que você faz em sequência. Use a forma て para ligar a primeira ação à seguinte.',
  productionModel: 'あさごはんを たべて、がっこうへ いきます。',
  productionCriteria: ['Usou a forma て no primeiro verbo.', 'Colocou as ações em ordem compreensível.'],
  speakingPrompt: 'Faça shadowing: ouça a frase, repita acompanhando o ritmo e depois diga sem o áudio.',
  speakingExample: oldMorningLesson.grammarExample,
  kanjiFocus: [{ character: '駅', reading: 'えき', meaning: 'estação', components: ['馬 e 尺 são componentes gráficos do caractere.'], contextExample: '駅まで あるきます。', mnemonic: 'Imagine um cavalo esperando junto à estação para lembrar a forma. É um mnemônico visual, não a origem nem o significado dos componentes.' }],
})

export const JAPANESE_N5_COURSE_LESSONS: readonly JapaneseCourseLesson[] = [
  greetings,
  classroomPhrases,
  selfIntroduction,
  askAboutPeople,
  identifyObjects,
  numbersAndPrices,
  dailyRoutine,
  morningRoutine,
  foodPreferences,
  orderFood,
  family,
  homeLocation,
  townPlaces,
  transport,
  hobbies,
  pastWeekend,
  invitations,
  plansAndMessages,
  readNotice,
  n5Checkpoint,
].sort((left, right) => left.order - right.order)

export const JAPANESE_COURSE_LESSONS: readonly JapaneseCourseLesson[] = [
  ...JAPANESE_N5_COURSE_LESSONS,
  ...JAPANESE_N4_COURSE_LESSONS,
]

export const JAPANESE_COURSE_LESSONS_BY_ID = new Map(
  JAPANESE_COURSE_LESSONS.map((courseLesson) => [courseLesson.id, courseLesson] as const),
)

export function findJapaneseLessonContext(wordReading: string): string | null {
  return JAPANESE_COURSE_LESSONS.find((courseLesson) =>
    courseLesson.vocabulary.some((word) => word.reading === wordReading || word.japanese === wordReading),
  )?.passage ?? null
}
