import { useSearchParams } from 'react-router'
import { ActionCard, BackLink, Box, Button, CardGrid, Tag, Typography } from '../../../components'
import { japanesePaths } from '../../../navigation/pages'
import {
  DictationPanel,
  KanaPanel,
  KanjiPanel,
  RoleplayPanel,
  ShadowingPanel,
  WritingPanel,
} from './ActivityPanels'
import { KanaCoursePanel } from './KanaCoursePanel'
import styles from './JapanesePracticePage.module.css'

const activities = [
  { id: 'kana', label: 'Hiragana e Katakana', description: 'Ouça, reconheça e pratique a escrita.' },
  { id: 'kanji', label: 'Kanji em contexto', description: 'Estude componentes, frase e mnemônico.' },
  { id: 'shadowing', label: 'Shadowing', description: 'Repita o áudio e compare sua gravação.' },
  { id: 'roleplay', label: 'Roleplay', description: 'Responda em uma situação cotidiana guiada.' },
  { id: 'dictation', label: 'Ditado', description: 'Treine a escuta escrevendo em japonês.' },
  { id: 'writing', label: 'Escrita', description: 'Produza frases e revise com um roteiro.' },
] as const

type ActivityId = (typeof activities)[number]['id']

const isActivityId = (value: string | null): value is ActivityId =>
  activities.some((activity) => activity.id === value)

export function JapanesePracticePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedActivity = searchParams.get('activity')
  const activeActivity: ActivityId = isActivityId(requestedActivity) ? requestedActivity : 'kana'
  const returnToCourse = searchParams.get('from') === 'course'
  const courseKanaMode = searchParams.get('mode') === 'course' && activeActivity === 'kana'

  if (courseKanaMode) {
    return (
      <Box as="div" className={styles.page}>
        <BackLink to={japanesePaths.course}>Voltar à trilha N5</BackLink>
        <KanaCoursePanel key={searchParams.get('lesson') ?? 'course-kana'} lessonId={searchParams.get('lesson')} />
      </Box>
    )
  }

  const selectActivity = (activityId: ActivityId) => {
    const nextSearchParams = new URLSearchParams(searchParams)
    nextSearchParams.set('activity', activityId)
    setSearchParams(nextSearchParams)
  }

  const activityPanel = () => {
    switch (activeActivity) {
      case 'kana': return <KanaPanel />
      case 'kanji': return <KanjiPanel />
      case 'shadowing': return <ShadowingPanel />
      case 'roleplay': return <RoleplayPanel />
      case 'dictation': return <DictationPanel />
      case 'writing': return <WritingPanel />
    }
  }

  return (
    <Box as="div" className={styles.page}>
      <BackLink to={returnToCourse ? japanesePaths.course : '/languages/japanese'}>
        {returnToCourse ? 'Voltar à trilha N5' : 'Voltar ao japonês'}
      </BackLink>
      <Box as="div" className={styles.intro}>
        <Box as="div" className={styles.introTitle}>
          <Box as="div">
            <Tag size="sm" color="blue">Prática paralela</Tag>
            <Typography as="h1" variant="display" size="2xl">Treine japonês em uso</Typography>
          </Box>
          <Button variant="outline" onClick={() => selectActivity('kana')}>Começar por kana</Button>
        </Box>
        <Typography variant="body">
          A trilha de fala, escuta e escrita complementa o currículo JLPT. Cada atividade registra apenas o que você praticou neste navegador.
        </Typography>
      </Box>

      <Box as="div" className={styles.activityLayout}>
        <Box as="nav" className={styles.activityNav} role="tablist" aria-label="Atividades de japonês">
          {activities.map((activity) => (
            <Button
              key={activity.id}
              role="tab"
              aria-selected={activeActivity === activity.id}
              aria-controls="japanese-activity-panel"
              id={`activity-tab-${activity.id}`}
              className={styles.activityTab}
              variant={activeActivity === activity.id ? 'soft' : 'ghost'}
              onClick={() => selectActivity(activity.id)}
            >
              <span className={styles.activityTabCopy}>
                <span>{activity.label}</span>
                <span>{activity.description}</span>
              </span>
            </Button>
          ))}
        </Box>
        <Box
          as="section"
          id="japanese-activity-panel"
          className={styles.activityContent}
          role="tabpanel"
          aria-labelledby={`activity-tab-${activeActivity}`}
        >
          {activityPanel()}
        </Box>
      </Box>

      <Box as="section" className={styles.freePractice} aria-labelledby="free-practice-title">
        <Box as="div" className={styles.sectionHeading}>
          <Box as="div">
            <Typography id="free-practice-title" as="h2" variant="subtitle">Treinos livres</Typography>
            <Typography variant="caption">Escolha grupos e quantidade para praticar no seu ritmo.</Typography>
          </Box>
          <Tag size="sm" color="gray">Sem afetar o plano de novas palavras</Tag>
        </Box>
        <CardGrid>
          <ActionCard title="Hiragana" to={japanesePaths.lettersHome} visual={<Typography as="span" lang="ja" size="2xl" weight="semibold" color="inherit">あ</Typography>}>
            Revise caracteres que já conhece e treine a escrita.
          </ActionCard>
          <ActionCard title="Palavras" to={japanesePaths.wordsHome} visual={<Typography as="span" lang="ja" size="2xl" weight="semibold" color="inherit">みず</Typography>}>
            Pratique vocabulário em japonês e consulte as dicas de apoio quando precisar.
          </ActionCard>
        </CardGrid>
      </Box>
    </Box>
  )
}
