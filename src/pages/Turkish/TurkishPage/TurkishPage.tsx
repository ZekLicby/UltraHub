import { ModuleHome } from '../../../components'
import { turkishPaths } from '../../../navigation/pages'

export function TurkishPage() {
  return (
    <ModuleHome
      studyDescription="Estude o alfabeto, o vocabulário e a gramática do turco."
      studyTo={turkishPaths.study}
      practiceDisabled
    />
  )
}
