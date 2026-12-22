/**
 * Internal, proposed learning sequence for the N5 path.
 * This is a pedagogical course, not an official JLPT grammar or vocabulary list.
 */
export type JapaneseJlptLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'
export type JapaneseCurriculumSkill = 'reading' | 'listening' | 'speaking' | 'writing'
export type JapaneseCurriculumContentStatus = 'planned' | 'sample' | 'available'

export interface JapaneseCurriculumUnit {
  id: string
  level: JapaneseJlptLevel
  order: number
  title: string
  theme: string
  summary: string
  canDo: readonly string[]
  prerequisites: readonly string[]
  writingSystemFocus: readonly string[]
  grammarFocus: readonly string[]
  vocabularyThemes: readonly string[]
  kanjiInContext: readonly string[]
  skills: readonly JapaneseCurriculumSkill[]
  contentStatus: JapaneseCurriculumContentStatus
  kanaLessonIds: readonly string[]
  lessonIds: readonly string[]
}

export interface JapaneseCurriculumLevel {
  level: JapaneseJlptLevel
  title: string
  description: string
  alignmentNote: string
  contentStatus: 'planned' | 'available'
  units: readonly JapaneseCurriculumUnit[]
}

export const JAPANESE_N5_CURRICULUM: JapaneseCurriculumLevel = {
  level: 'N5',
  title: 'Fundamentos',
  description: 'Uma sequência inicial para compreender japonês básico e usá-lo em situações familiares.',
  alignmentNote: 'Sequência pedagógica interna orientada ao N5; não representa uma lista oficial de gramática ou vocabulário do JLPT.',
  contentStatus: 'available',
  units: [
    {
      id: 'n5-first-steps',
      level: 'N5',
      order: 1,
      title: 'Sons, escrita e primeiras interações',
      theme: 'Primeiros contatos',
      summary: 'Aprenda os primeiros grupos de hiragana com áudio e recuperação ativa enquanto pratica expressões úteis para participar da aula.',
      canDo: [
        'Reconheço os sons básicos e leio grupos de hiragana em palavras familiares.',
        'Consigo trocar cumprimentos simples e pedir que repitam ou expliquem uma palavra.',
      ],
      prerequisites: [],
      writingSystemFocus: ['Vogais e hiragana em grupos progressivos', 'Primeiras palavras em katakana', 'Ritmo moraico, vogais longas e consoantes geminadas em contexto'],
      grammarFocus: ['Expressões fixas de cumprimento e sala de aula', 'Ordem básica das frases em exemplos curtos'],
      vocabularyThemes: ['Saudações e despedidas', 'Instruções de estudo', 'Frases para pedir ajuda'],
      kanjiInContext: ['Reconhecer que kanji aparece dentro de palavras; iniciar por formas frequentes quando forem ensinadas em contexto'],
      skills: ['listening', 'speaking', 'reading', 'writing'],
      contentStatus: 'available',
      kanaLessonIds: ['n5-kana-hiragana-1'],
      lessonIds: ['n5-greetings-and-sounds', 'n5-classroom-phrases'],
    },
    {
      id: 'n5-self-introductions',
      level: 'N5',
      order: 2,
      title: 'Apresentações e dados pessoais',
      theme: 'Sobre mim',
      summary: 'Aprenda a se apresentar, perguntar nome e origem e registrar informações pessoais simples.',
      canDo: [
        'Consigo dizer meu nome, de onde venho e algumas informações simples sobre mim.',
        'Consigo perguntar e responder nome e origem em uma conversa curta.',
        'Consigo preencher meu nome e país em um formulário simples.',
      ],
      prerequisites: ['n5-first-steps'],
      writingSystemFocus: ['Hiragana em palavras e frases', 'Katakana para nomes e palavras estrangeiras'],
      grammarFocus: ['Nです e N1はN2です', 'Perguntas com か', 'Uso inicial de も e の', 'Origem com から来ました'],
      vocabularyThemes: ['Nomes e formas de tratamento', 'Países e idiomas', 'Ocupações e relações pessoais'],
      kanjiInContext: ['Nome, país e pessoa; introduzir componentes e pistas visuais junto às palavras'],
      skills: ['listening', 'speaking', 'reading', 'writing'],
      contentStatus: 'available',
      kanaLessonIds: ['n5-kana-hiragana-2', 'n5-kana-katakana-1'],
      lessonIds: ['n5-self-introduction', 'n5-ask-about-people'],
    },
    {
      id: 'n5-people-things-and-numbers',
      level: 'N5',
      order: 3,
      title: 'Pessoas, objetos e números',
      theme: 'O que está ao meu redor',
      summary: 'Identifique objetos, pergunte o que são e use números em situações cotidianas simples.',
      canDo: [
        'Consigo identificar objetos próximos e perguntar o que são.',
        'Consigo falar de posse e usar números em uma compra ou atividade simples.',
      ],
      prerequisites: ['n5-self-introductions'],
      writingSystemFocus: ['Katakana em produtos e palavras emprestadas', 'Leitura gradual de números e kanji frequentes'],
      grammarFocus: ['これ・それ・あれ e この・その・あの', 'Relação entre substantivos com の', 'Contadores apresentados em grupos pequenos'],
      vocabularyThemes: ['Objetos pessoais e da sala', 'Números e preços', 'Pessoas e itens do cotidiano'],
      kanjiInContext: ['Números e nomes de itens em etiquetas, listas e preços'],
      skills: ['listening', 'speaking', 'reading', 'writing'],
      contentStatus: 'available',
      kanaLessonIds: ['n5-kana-hiragana-3', 'n5-kana-katakana-2'],
      lessonIds: ['n5-identify-objects', 'n5-numbers-and-prices'],
    },
    {
      id: 'n5-routines-and-time',
      level: 'N5',
      order: 4,
      title: 'Rotina e horários',
      theme: 'Meu dia',
      summary: 'Fale de horários e ações habituais; entenda uma rotina curta e a ordem de ações.',
      canDo: [
        'Consigo dizer a que horas faço atividades conhecidas.',
        'Consigo compreender uma rotina curta e identificar o que acontece primeiro e depois.',
      ],
      prerequisites: ['n5-people-things-and-numbers'],
      writingSystemFocus: ['Hiragana e katakana dentro de uma história curta', 'Reconhecer datas e horários em textos simples'],
      grammarFocus: ['Verbos na forma polida não passada ます／ません, usada para hábitos e planos', 'Horário com に e objeto com を', 'Frequência em expressões cotidianas', 'A forma て para ligar ações'],
      vocabularyThemes: ['Horas e dias', 'Ações da rotina', 'Deslocamentos familiares'],
      kanjiInContext: ['Horários e palavras de rotina, apoiados por componentes e exemplos de frase'],
      skills: ['listening', 'speaking', 'reading', 'writing'],
      contentStatus: 'available',
      kanaLessonIds: ['n5-kana-katakana-3', 'n5-kana-hiragana-dakuten-1'],
      lessonIds: ['n5-time-and-daily-routine', 'n5-morning-city'],
    },
    {
      id: 'n5-food-and-requests',
      level: 'N5',
      order: 5,
      title: 'Comida, preferências e pedidos',
      theme: 'Comer fora e escolher',
      summary: 'Entenda opções simples, diga do que gosta e faça um pedido curto.',
      canDo: [
        'Consigo dizer de quais alimentos e bebidas gosto ou não gosto.',
        'Consigo pedir algo simples e compreender uma pergunta curta sobre meu pedido.',
      ],
      prerequisites: ['n5-routines-and-time'],
      writingSystemFocus: ['Katakana em comidas e produtos', 'Kanji de alimentos quando aparecerem em contexto'],
      grammarFocus: ['Preferências com が好きです', 'Pedido com をください', 'Preço e quantidade em situações guiadas'],
      vocabularyThemes: ['Comidas e bebidas', 'Cardápios', 'Preços e quantidades'],
      kanjiInContext: ['Palavras de cardápio, placas e embalagens; associar forma, componente e frase'],
      skills: ['listening', 'speaking', 'reading', 'writing'],
      contentStatus: 'available',
      kanaLessonIds: ['n5-kana-hiragana-dakuten-2', 'n5-kana-katakana-dakuten-1'],
      lessonIds: ['n5-food-preferences', 'n5-order-food'],
    },
    {
      id: 'n5-family-home-and-location',
      level: 'N5',
      order: 6,
      title: 'Família, casa e localização',
      theme: 'Onde estão as pessoas e as coisas?',
      summary: 'Fale de pessoas e lugares familiares e pergunte onde algo ou alguém está.',
      canDo: [
        'Consigo descrever quem faz parte da minha família com frases simples.',
        'Consigo perguntar e responder onde uma pessoa ou objeto está.',
      ],
      prerequisites: ['n5-food-and-requests'],
      writingSystemFocus: ['Leitura de palavras frequentes com kanji em frases curtas'],
      grammarFocus: ['Existência com あります／います', 'Localização com に', 'Moradia com lugar + に住んでいます', 'Posições e relações espaciais', 'Revisão de posse com の'],
      vocabularyThemes: ['Família', 'Casa e cômodos', 'Móveis e lugares conhecidos'],
      kanjiInContext: ['Pessoas, casa e lugares; usar componentes e mnemônicos sem tratar associações como etimologia'],
      skills: ['listening', 'speaking', 'reading', 'writing'],
      contentStatus: 'available',
      kanaLessonIds: ['n5-kana-katakana-dakuten-2'],
      lessonIds: ['n5-my-family', 'n5-home-and-location'],
    },
    {
      id: 'n5-town-and-transport',
      level: 'N5',
      order: 7,
      title: 'Cidade, transporte e direções',
      theme: 'Como chegar?',
      summary: 'Pergunte onde fica um lugar, entenda instruções curtas de direção e fale de trajetos conhecidos.',
      canDo: [
        'Consigo perguntar como chegar a um lugar conhecido e entender uma resposta curta.',
        'Consigo dizer de onde saio, para onde vou e como me desloco.',
      ],
      prerequisites: ['n5-family-home-and-location'],
      writingSystemFocus: ['Hiragana, katakana e kanji de placas e mapas simples'],
      grammarFocus: ['Destino com へ／に行きます', 'Meio de transporte com で', 'Trajeto com から e まで', 'Perguntas com どこ e どうやって', 'Direções com まっすぐ／右・左 e instruções com てください'],
      vocabularyThemes: ['Locais da cidade', 'Transporte público', 'Direções, placas e duração'],
      kanjiInContext: ['Direções e transporte em mapa, placa ou aviso curto'],
      skills: ['listening', 'speaking', 'reading', 'writing'],
      contentStatus: 'available',
      kanaLessonIds: ['n5-kana-hiragana-combinations', 'n5-kana-katakana-combinations'],
      lessonIds: ['n5-ask-about-places', 'n5-transport-and-directions'],
    },
    {
      id: 'n5-free-time-and-past',
      level: 'N5',
      order: 8,
      title: 'Tempo livre e passado',
      theme: 'O que fiz no meu dia de folga?',
      summary: 'Converse sobre atividades de lazer e conte, em frases simples, o que fez.',
      canDo: [
        'Consigo perguntar e responder sobre uma atividade recente de lazer.',
        'Consigo entender a ideia principal de uma mensagem curta sobre um passeio.',
      ],
      prerequisites: ['n5-town-and-transport'],
      writingSystemFocus: ['Leitura de mensagens e legendas curtas com apoio visual'],
      grammarFocus: ['Passado afirmativo e negativo de verbos em ました／ませんでした', 'Passado de adjetivos い em descrições e impressões', 'Sequência temporal em narrativas simples'],
      vocabularyThemes: ['Hobbies', 'Dias de folga', 'Lugares visitados e impressões'],
      kanjiInContext: ['Palavras de tempo, atividades e lugares em mensagens curtas'],
      skills: ['listening', 'speaking', 'reading', 'writing'],
      contentStatus: 'available',
      kanaLessonIds: ['n5-kana-hiragana-voiced-combinations', 'n5-kana-katakana-voiced-combinations'],
      lessonIds: ['n5-hobbies-and-frequency', 'n5-past-weekend'],
    },
    {
      id: 'n5-plans-and-invitations',
      level: 'N5',
      order: 9,
      title: 'Planos e convites',
      theme: 'Vamos fazer algo?',
      summary: 'Convide alguém, aceite ou proponha outro dia e combine um horário.',
      canDo: [
        'Consigo fazer e responder a um convite simples.',
        'Consigo dizer quando estou disponível e combinar uma atividade conhecida.',
      ],
      prerequisites: ['n5-free-time-and-past'],
      writingSystemFocus: ['Datas e horários em mensagens curtas', 'Kanji frequentes em convites e avisos'],
      grammarFocus: ['Convites com ませんか', 'Sugestões com ましょう', 'Revisão de tempo e lugar em planos'],
      vocabularyThemes: ['Calendário e disponibilidade', 'Atividades', 'Mensagens de convite'],
      kanjiInContext: ['Datas, dias e atividades em calendários e mensagens'],
      skills: ['listening', 'speaking', 'reading', 'writing'],
      contentStatus: 'available',
      kanaLessonIds: ['n5-kana-katakana-loan-sounds', 'n5-kana-rhythm'],
      lessonIds: ['n5-invitations', 'n5-plans-and-messages'],
    },
    {
      id: 'n5-integration-checkpoint',
      level: 'N5',
      order: 10,
      title: 'Integração e checkpoint N5',
      theme: 'Usar o que aprendi',
      summary: 'Combine os conteúdos em leitura, escuta, interação e produção curta antes de avançar.',
      canDo: [
        'Consigo compreender a ideia principal de um diálogo curto sobre temas familiares.',
        'Consigo localizar informações explícitas em um aviso ou mensagem simples.',
        'Consigo apresentar informações pessoais e rotina em frases conectadas.',
      ],
      prerequisites: ['n5-plans-and-invitations'],
      writingSystemFocus: ['Revisão progressiva de hiragana, katakana e kanji estudados'],
      grammarFocus: ['Recuperação cumulativa de padrões estudados', 'Escolha do padrão adequado ao contexto'],
      vocabularyThemes: ['Revisão cumulativa de situações familiares'],
      kanjiInContext: ['Reconhecer palavras conhecidas em textos curtos sem depender de lista isolada'],
      skills: ['listening', 'speaking', 'reading', 'writing'],
      contentStatus: 'available',
      kanaLessonIds: [],
      lessonIds: ['n5-read-a-notice', 'n5-integrated-checkpoint'],
    },
  ],
}
