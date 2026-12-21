import { JAPANESE_N4_CURRICULUM } from './curriculumN4'
import { JAPANESE_N5_CURRICULUM, type JapaneseCurriculumLevel, type JapaneseJlptLevel } from './curriculum'

export interface JapaneseCourseLevelDefinition {
  level: JapaneseJlptLevel
  title: string
  description: string
  status: 'available' | 'planned'
  curriculum: JapaneseCurriculumLevel | null
}

export const JAPANESE_COURSE_LEVELS: readonly JapaneseCourseLevelDefinition[] = [
  {
    level: 'N5', title: 'Fundamentos',
    description: 'Compreender e usar expressões básicas em situações familiares.',
    status: 'available', curriculum: JAPANESE_N5_CURRICULUM,
  },
  {
    level: 'N4', title: 'Básico em expansão',
    description: 'Compreender textos cotidianos e explicar experiências, planos e razões.',
    status: 'available', curriculum: JAPANESE_N4_CURRICULUM,
  },
  {
    level: 'N3', title: 'Intermediário',
    description: 'Ampliar a compreensão de textos e conversas em situações cotidianas.',
    status: 'planned', curriculum: null,
  },
  {
    level: 'N2', title: 'Avançado',
    description: 'Compreender japonês em uma gama mais ampla de situações.',
    status: 'planned', curriculum: null,
  },
  {
    level: 'N1', title: 'Proficiência avançada',
    description: 'Aprofundar a compreensão de materiais complexos e variados.',
    status: 'planned', curriculum: null,
  },
]

export const JAPANESE_AVAILABLE_CURRICULA = JAPANESE_COURSE_LEVELS
  .flatMap((definition) => definition.curriculum ? [definition.curriculum] : [])

export const JAPANESE_CURRICULUMS_BY_LEVEL = new Map(
  JAPANESE_AVAILABLE_CURRICULA.map((curriculum) => [curriculum.level, curriculum] as const),
)

export function getJapaneseCurriculum(level: string | null | undefined): JapaneseCurriculumLevel | null {
  if (!level) return null
  return JAPANESE_CURRICULUMS_BY_LEVEL.get(level as JapaneseJlptLevel) ?? null
}

export function getJapaneseCourseLevel(level: string | null | undefined): JapaneseCourseLevelDefinition | null {
  if (!level) return null
  return JAPANESE_COURSE_LEVELS.find((definition) => definition.level === level) ?? null
}
