import { JAPANESE_N4_UNIT_CHECKPOINTS } from './unitCheckpointsN4'

export type JapaneseCheckpointSkill = 'comprehension' | 'vocabulary' | 'grammar'

export interface JapaneseCheckpointQuestion {
  id: string
  skill: JapaneseCheckpointSkill
  prompt: string
  options: { id: string; label: string }[]
  answer: string
  explanation: string
  lessonId: string
}

export interface JapaneseUnitCheckpoint {
  unitId: string
  questions: readonly JapaneseCheckpointQuestion[]
}

const checkpoint = (
  unitId: string,
  questions: JapaneseCheckpointQuestion[],
): JapaneseUnitCheckpoint => ({ unitId, questions })

/** Formative retrieval checks: one comprehension, one vocabulary and one grammar item per unit. */
export const JAPANESE_N5_UNIT_CHECKPOINTS: readonly JapaneseUnitCheckpoint[] = [
  checkpoint('n5-first-steps', [
    {
      id: 'greeting-context', skill: 'comprehension',
      prompt: 'Na conversa pela manhã, que expressão o estudante usa para cumprimentar o professor?',
      options: [
        { id: 'ohayou', label: 'おはようございます。' },
        { id: 'konnichiwa', label: 'こんにちは。' },
        { id: 'oyasumi', label: 'おやすみなさい。' },
      ],
      answer: 'ohayou',
      explanation: 'A conversa acontece pela manhã; おはようございます é o cumprimento polido usado nesse período.',
      lessonId: 'n5-greetings-and-sounds',
    },
    {
      id: 'repeat-request', skill: 'vocabulary',
      prompt: 'Qual expressão significa “mais uma vez”?',
      options: [
        { id: 'mouichido', label: 'もういちど' },
        { id: 'arigatou', label: 'ありがとうございます' },
        { id: 'sayonara', label: 'さようなら' },
      ],
      answer: 'mouichido',
      explanation: 'もういちど significa “mais uma vez” e aparece no pedido para ouvir novamente.',
      lessonId: 'n5-classroom-phrases',
    },
    {
      id: 'question-particle', skill: 'grammar',
      prompt: 'O que か faz no fim de uma pergunta polida?',
      options: [
        { id: 'question', label: 'Marca a frase como pergunta.' },
        { id: 'origin', label: 'Indica de onde alguém veio.' },
        { id: 'possession', label: 'Indica que algo pertence a alguém.' },
      ],
      answer: 'question',
      explanation: 'Em uma pergunta polida, か costuma aparecer no fim da frase.',
      lessonId: 'n5-classroom-phrases',
    },
  ]),
  checkpoint('n5-self-introductions', [
    {
      id: 'origin-introduction', skill: 'comprehension',
      prompt: 'Na apresentação, de onde Maria diz que veio?',
      options: [
        { id: 'brazil', label: 'Do Brasil.' },
        { id: 'japan', label: 'Do Japão.' },
        { id: 'osaka', label: 'De Osaka.' },
      ],
      answer: 'brazil',
      explanation: 'ブラジルから来ました indica que Maria veio do Brasil; から marca a origem.',
      lessonId: 'n5-self-introduction',
    },
    {
      id: 'name-vocabulary', skill: 'vocabulary',
      prompt: 'Qual palavra significa “nome”?',
      options: [
        { id: 'namae', label: 'なまえ' },
        { id: 'kuni', label: 'くに' },
        { id: 'gakusei', label: 'がくせい' },
      ],
      answer: 'namae',
      explanation: 'なまえ significa “nome” e aparece na pergunta おなまえは？.',
      lessonId: 'n5-ask-about-people',
    },
    {
      id: 'mo-particle', skill: 'grammar',
      prompt: 'Em わたしも, o que も comunica?',
      options: [
        { id: 'also', label: '“Também”, acrescentando uma informação semelhante.' },
        { id: 'question', label: 'Que a frase é uma pergunta.' },
        { id: 'location', label: 'O lugar onde alguém está.' },
      ],
      answer: 'also',
      explanation: 'も substitui は quando a informação também vale para outra pessoa ou assunto.',
      lessonId: 'n5-ask-about-people',
    },
  ]),
  checkpoint('n5-people-things-and-numbers', [
    {
      id: 'distant-object', skill: 'comprehension',
      prompt: 'No diálogo, qual palavra aponta para um objeto distante de quem fala e de quem ouve?',
      options: [
        { id: 'are', label: 'あれ' },
        { id: 'kore', label: 'これ' },
        { id: 'sore', label: 'それ' },
      ],
      answer: 'are',
      explanation: 'あれ aponta para algo distante das duas pessoas.',
      lessonId: 'n5-identify-objects',
    },
    {
      id: 'price-vocabulary', skill: 'vocabulary',
      prompt: 'Qual palavra é usada para perguntar o preço?',
      options: [
        { id: 'ikura', label: 'いくら' },
        { id: 'doko', label: 'どこ' },
        { id: 'nani', label: 'なに' },
      ],
      answer: 'ikura',
      explanation: 'いくら pergunta “quanto custa?”. どこ pergunta “onde?” e なに pergunta “o que?”.',
      lessonId: 'n5-numbers-and-prices',
    },
    {
      id: 'kono-pattern', skill: 'grammar',
      prompt: 'Como se usa この?',
      options: [
        { id: 'before-noun', label: 'Antes de um substantivo: このペン.' },
        { id: 'standalone', label: 'Sozinho, sem substantivo: このです.' },
        { id: 'after-verb', label: 'Depois do verbo, para indicar passado.' },
      ],
      answer: 'before-noun',
      explanation: 'この acompanha um substantivo. Para apontar sem nomeá-lo, use これ.',
      lessonId: 'n5-identify-objects',
    },
  ]),
  checkpoint('n5-routines-and-time', [
    {
      id: 'wake-up-time', skill: 'comprehension',
      prompt: 'A que horas a pessoa acorda na história da rotina?',
      options: [
        { id: 'seven', label: 'Às sete.' },
        { id: 'eight', label: 'Às oito.' },
        { id: 'nine', label: 'Às nove.' },
      ],
      answer: 'seven',
      explanation: 'しちじに おきます significa “acordo às sete”; às oito a pessoa vai à escola.',
      lessonId: 'n5-time-and-daily-routine',
    },
    {
      id: 'ikimasu-vocabulary', skill: 'vocabulary',
      prompt: 'O que いきます significa?',
      options: [
        { id: 'go', label: 'Ir.' },
        { id: 'wake', label: 'Acordar.' },
        { id: 'eat', label: 'Comer.' },
      ],
      answer: 'go',
      explanation: 'いきます significa “ir” e aparece na frase sobre ir à escola.',
      lessonId: 'n5-time-and-daily-routine',
    },
    {
      id: 'time-ni', skill: 'grammar',
      prompt: 'Em しちじに おきます, para que serve に?',
      options: [
        { id: 'time', label: 'Marca o horário da ação.' },
        { id: 'object', label: 'Marca o objeto que a pessoa come.' },
        { id: 'transport', label: 'Marca o meio de transporte.' },
      ],
      answer: 'time',
      explanation: 'Depois de um horário específico, に indica quando a ação acontece.',
      lessonId: 'n5-time-and-daily-routine',
    },
  ]),
  checkpoint('n5-food-and-requests', [
    {
      id: 'food-preference', skill: 'comprehension',
      prompt: 'De qual comida a pessoa diz que gosta?',
      options: [
        { id: 'udon', label: 'Udon.' },
        { id: 'fish', label: 'Peixe.' },
        { id: 'coffee', label: 'Café.' },
      ],
      answer: 'udon',
      explanation: 'A resposta はい、すきです retoma a pergunta sobre udon; depois a pessoa diz que não gosta muito de peixe.',
      lessonId: 'n5-food-preferences',
    },
    {
      id: 'one-item', skill: 'vocabulary',
      prompt: 'Em um pedido, o que ひとつ indica?',
      options: [
        { id: 'one', label: 'Um item; uma unidade.' },
        { id: 'two', label: 'Dois itens.' },
        { id: 'price', label: 'O preço do item.' },
      ],
      answer: 'one',
      explanation: 'ひとつ é uma contagem geral usada aqui para pedir uma unidade.',
      lessonId: 'n5-order-food',
    },
    {
      id: 'request-wo', skill: 'grammar',
      prompt: 'Em おちゃを おねがいします, o que を marca?',
      options: [
        { id: 'requested-item', label: 'O item pedido: o chá.' },
        { id: 'time', label: 'O horário do pedido.' },
        { id: 'place', label: 'O lugar onde o chá está.' },
      ],
      answer: 'requested-item',
      explanation: 'を marca o item ao qual a ação ou o pedido se dirige.',
      lessonId: 'n5-order-food',
    },
  ]),
  checkpoint('n5-family-home-and-location', [
    {
      id: 'sister-location', skill: 'comprehension',
      prompt: 'Onde a irmã mais velha mora?',
      options: [
        { id: 'osaka', label: 'Em Osaka.' },
        { id: 'tokyo', label: 'Em Tóquio.' },
        { id: 'room', label: 'No quarto.' },
      ],
      answer: 'osaka',
      explanation: 'あねは おおさかに すんでいます diz que a irmã mais velha mora em Osaka.',
      lessonId: 'n5-my-family',
    },
    {
      id: 'yonin-vocabulary', skill: 'vocabulary',
      prompt: 'O que よにん significa?',
      options: [
        { id: 'four-people', label: 'Quatro pessoas.' },
        { id: 'three-people', label: 'Três pessoas.' },
        { id: 'four-objects', label: 'Quatro objetos.' },
      ],
      answer: 'four-people',
      explanation: 'よにん é a leitura de 四人, “quatro pessoas”.',
      lessonId: 'n5-my-family',
    },
    {
      id: 'imasu-grammar', skill: 'grammar',
      prompt: 'Qual verbo combina com um animal que está em um lugar?',
      options: [
        { id: 'imasu', label: 'います' },
        { id: 'arimasu', label: 'あります' },
        { id: 'ikimasu', label: 'いきます' },
      ],
      answer: 'imasu',
      explanation: 'います expressa existência ou localização de pessoas e animais; あります é usado para objetos e plantas.',
      lessonId: 'n5-home-and-location',
    },
  ]),
  checkpoint('n5-town-and-transport', [
    {
      id: 'library-location', skill: 'comprehension',
      prompt: 'Como a pessoa deve seguir para chegar à biblioteca?',
      options: [
        { id: 'straight-right', label: 'Seguir reto; a biblioteca fica à direita.' },
        { id: 'straight-left', label: 'Seguir reto; a biblioteca fica à esquerda.' },
        { id: 'front-station', label: 'A biblioteca fica em frente à estação.' },
      ],
      answer: 'straight-right',
      explanation: 'まっすぐ いってください pede que a pessoa siga reto; みぎに あります informa que a biblioteca fica à direita.',
      lessonId: 'n5-ask-about-places',
    },
    {
      id: 'douyatte-vocabulary', skill: 'vocabulary',
      prompt: 'O que どうやって pergunta?',
      options: [
        { id: 'how', label: 'Como; de que maneira.' },
        { id: 'where', label: 'Onde.' },
        { id: 'when', label: 'Quando.' },
      ],
      answer: 'how',
      explanation: 'どうやって pergunta o meio ou a maneira de fazer um trajeto.',
      lessonId: 'n5-transport-and-directions',
    },
    {
      id: 'transport-de', skill: 'grammar',
      prompt: 'Em バスで いきます, que informação で marca?',
      options: [
        { id: 'means', label: 'O meio de transporte: de ônibus.' },
        { id: 'origin', label: 'O ponto de partida.' },
        { id: 'destination', label: 'O limite ou destino do trajeto.' },
      ],
      answer: 'means',
      explanation: 'で indica o meio usado. から marca a origem e まで indica até onde se vai.',
      lessonId: 'n5-transport-and-directions',
    },
  ]),
  checkpoint('n5-free-time-and-past', [
    {
      id: 'hobby-frequency', skill: 'comprehension',
      prompt: 'Com que frequência a pessoa joga futebol no parque?',
      options: [
        { id: 'sometimes', label: 'Às vezes.' },
        { id: 'often', label: 'Com frequência.' },
        { id: 'never', label: 'Nunca.' },
      ],
      answer: 'sometimes',
      explanation: 'ときどき significa “às vezes”. よく aparece na frase seguinte para falar de filmes.',
      lessonId: 'n5-hobbies-and-frequency',
    },
    {
      id: 'kinou-vocabulary', skill: 'vocabulary',
      prompt: 'Qual expressão significa “ontem”?',
      options: [
        { id: 'kinou', label: 'きのう' },
        { id: 'raishuu', label: 'らいしゅう' },
        { id: 'mainichi', label: 'まいにち' },
      ],
      answer: 'kinou',
      explanation: 'きのう significa “ontem”; らいしゅう significa “na próxima semana”.',
      lessonId: 'n5-past-weekend',
    },
    {
      id: 'past-mashita', skill: 'grammar',
      prompt: 'Qual forma indica que uma ação não aconteceu no passado?',
      options: [
        { id: 'masen-deshita', label: 'ませんでした' },
        { id: 'mashita', label: 'ました' },
        { id: 'masen', label: 'ません' },
      ],
      answer: 'masen-deshita',
      explanation: 'Em verbos polidos, ませんでした marca o passado negativo, como みませんでした (“não assisti”).',
      lessonId: 'n5-past-weekend',
    },
  ]),
  checkpoint('n5-plans-and-invitations', [
    {
      id: 'invitation-day', skill: 'comprehension',
      prompt: 'Em que dia as duas pessoas combinam de se encontrar?',
      options: [
        { id: 'saturday', label: 'No sábado.' },
        { id: 'sunday', label: 'No domingo.' },
        { id: 'monday', label: 'Na segunda-feira.' },
      ],
      answer: 'sunday',
      explanation: 'A pessoa diz que sábado é complicado e informa にちようびは だいじょうぶです; por isso, combinam o encontro no domingo.',
      lessonId: 'n5-invitations',
    },
    {
      id: 'isshoni-vocabulary', skill: 'vocabulary',
      prompt: 'O que いっしょに significa?',
      options: [
        { id: 'together', label: 'Juntos.' },
        { id: 'tomorrow', label: 'Amanhã.' },
        { id: 'alone', label: 'Sozinho(a).' },
      ],
      answer: 'together',
      explanation: 'いっしょに indica que as pessoas farão algo juntas.',
      lessonId: 'n5-invitations',
    },
    {
      id: 'masenka-invitation', skill: 'grammar',
      prompt: 'Que intenção ませんか costuma expressar nesta unidade?',
      options: [
        { id: 'invite', label: 'Fazer um convite ou proposta polida.' },
        { id: 'past', label: 'Contar que algo aconteceu no passado.' },
        { id: 'command', label: 'Dar uma ordem direta.' },
      ],
      answer: 'invite',
      explanation: 'V-ませんか funciona como um convite: “que tal fazer…?” ou “vamos…?”.',
      lessonId: 'n5-invitations',
    },
  ]),
  checkpoint('n5-integration-checkpoint', [
    {
      id: 'notice-items', skill: 'comprehension',
      prompt: 'O que haverá no festival do aviso?',
      options: [
        { id: 'tea-snacks', label: 'Chá e doces.' },
        { id: 'books-pens', label: 'Livros e canetas.' },
        { id: 'bus-trains', label: 'Ônibus e trens.' },
      ],
      answer: 'tea-snacks',
      explanation: 'O aviso lista おちゃと おかし: chá e doces.',
      lessonId: 'n5-read-a-notice',
    },
    {
      id: 'start-time-vocabulary', skill: 'vocabulary',
      prompt: 'Em um horário, o que から pode indicar?',
      options: [
        { id: 'starting-at', label: 'A partir de; desde.' },
        { id: 'until', label: 'Até; limite final.' },
        { id: 'together', label: 'Junto com alguém.' },
      ],
      answer: 'starting-at',
      explanation: 'Com um horário, から indica o início: 10じから, “a partir das dez”.',
      lessonId: 'n5-read-a-notice',
    },
    {
      id: 'combined-invitation', skill: 'grammar',
      prompt: 'Qual frase faz um convite para ir ao parque juntos?',
      options: [
        { id: 'invite', label: 'いっしょに こうえんへ いきませんか。' },
        { id: 'past', label: 'こうえんへ いきました。' },
        { id: 'negative', label: 'こうえんへ いきません。' },
      ],
      answer: 'invite',
      explanation: 'A pergunta polida いきませんか convida a outra pessoa; no contexto, a proposta é ir juntos ao parque.',
      lessonId: 'n5-integrated-checkpoint',
    },
  ]),
]

export const JAPANESE_N5_UNIT_CHECKPOINTS_BY_ID = new Map(
  JAPANESE_N5_UNIT_CHECKPOINTS.map((unitCheckpoint) => [unitCheckpoint.unitId, unitCheckpoint] as const),
)

export const JAPANESE_UNIT_CHECKPOINTS: readonly JapaneseUnitCheckpoint[] = [
  ...JAPANESE_N5_UNIT_CHECKPOINTS,
  ...JAPANESE_N4_UNIT_CHECKPOINTS,
]

export const JAPANESE_UNIT_CHECKPOINTS_BY_ID = new Map(
  JAPANESE_UNIT_CHECKPOINTS.map((unitCheckpoint) => [unitCheckpoint.unitId, unitCheckpoint] as const),
)

export const JAPANESE_CHECKPOINT_SKILL_LABELS: Record<JapaneseCheckpointSkill, string> = {
  comprehension: 'Compreensão',
  vocabulary: 'Vocabulário',
  grammar: 'Gramática',
}
