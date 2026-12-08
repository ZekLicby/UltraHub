import { ActionCard, Box, CardGrid, Typography } from '../components'
import { navigation } from '../navigation/pages'
import styles from './HomePage.module.css'

export function HomePage() {
  return (
    <Box as="div" className={styles.page}>
      {navigation.map((group) => (
        <Box as="section" key={group.id} className={styles.group} aria-labelledby={`home-group-${group.id}`}>
          <Typography id={`home-group-${group.id}`} as="h2" variant="subtitle">{group.label}</Typography>
          <CardGrid className={styles.cards}>
            {group.pages.map((page) => {
              const Icon = page.icon
              return (
                <ActionCard key={page.id} title={page.title} visual={<Icon />} to={page.path}>
                  {page.description}
                </ActionCard>
              )
            })}
          </CardGrid>
        </Box>
      ))}
    </Box>
  )
}
