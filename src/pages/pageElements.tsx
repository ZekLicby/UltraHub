import type { ReactElement } from 'react'
import { QUIZ_CATEGORIES } from '../modules/codeQuest/categories'
import { TURKISH_LEVELS } from '../modules/turkish/data/levels'
import { QuizGamePage } from './Quiz/QuizGamePage/QuizGamePage'
import { QuizHomePage } from './Quiz/QuizHomePage/QuizHomePage'
import { QuizPracticePage } from './Quiz/QuizPracticePage/QuizPracticePage'
import { QuizResultPage } from './Quiz/QuizResultPage/QuizResultPage'
import { HeuristicsGamePage } from './Heuristics/HeuristicsGamePage/HeuristicsGamePage'
import { HeuristicsPage } from './Heuristics/HeuristicsPage/HeuristicsPage'
import { HeuristicsPracticePage } from './Heuristics/HeuristicsPracticePage/HeuristicsPracticePage'
import { HeuristicsResultPage } from './Heuristics/HeuristicsResultPage/HeuristicsResultPage'
import { JapanesePage } from './Japanese/JapanesePage/JapanesePage'
import { CoursePage } from './Japanese/CoursePage/CoursePage'
import { LessonPage } from './Japanese/LessonPage/LessonPage'
import { UnitCheckpointPage } from './Japanese/CheckpointPage/UnitCheckpointPage'
import { StatisticsPage } from './Japanese/StatisticsPage/StatisticsPage'
import { ProfileSettingsPage } from './ProfileSettingsPage/ProfileSettingsPage'
import { GamePage } from './Japanese/GamePage/GamePage'
import { JapanesePracticePage } from './Japanese/JapanesePracticePage/JapanesePracticePage'
import { LettersConfigPage } from './Japanese/LettersConfigPage/LettersConfigPage'
import { LettersHomePage } from './Japanese/LettersHomePage/LettersHomePage'
import { ResultPage } from './Japanese/ResultPage/ResultPage'
import { WordsConfigPage } from './Japanese/WordsConfigPage/WordsConfigPage'
import { WordsHomePage } from './Japanese/WordsHomePage/WordsHomePage'
import { ReviewPage } from './Japanese/ReviewPage/ReviewPage'
import { WritingGamePage } from './Japanese/WritingGamePage/WritingGamePage'
import { PlaceholderPage } from './PlaceholderPage'
import { PromptingGamePage } from './Prompting/PromptingGamePage/PromptingGamePage'
import { PromptingPage } from './Prompting/PromptingPage/PromptingPage'
import { PromptingPracticePage } from './Prompting/PromptingPracticePage/PromptingPracticePage'
import { PromptingResultPage } from './Prompting/PromptingResultPage/PromptingResultPage'
import { TurkishBookPage } from './Turkish/TurkishBookPage/TurkishBookPage'
import { TurkishChapterPage } from './Turkish/TurkishChapterPage/TurkishChapterPage'
import { TurkishPage } from './Turkish/TurkishPage/TurkishPage'
import { TurkishStudyPage } from './Turkish/TurkishStudyPage/TurkishStudyPage'

export const pageElements: Record<string, ReactElement> = {
  ...Object.fromEntries(
    QUIZ_CATEGORIES.flatMap((category) => [
      [category.id, <QuizHomePage category={category.id} />],
      [`${category.id}-practice`, <QuizPracticePage category={category.id} />],
      [`${category.id}-game`, <QuizGamePage category={category.id} />],
      [`${category.id}-result`, <QuizResultPage category={category.id} />],
    ]),
  ),
  heuristics: <HeuristicsPage />,
  'heuristics-practice': <HeuristicsPracticePage />,
  'heuristics-game': <HeuristicsGamePage />,
  'heuristics-result': <HeuristicsResultPage />,
  prompting: <PromptingPage />,
  'prompting-practice': <PromptingPracticePage />,
  'prompting-game': <PromptingGamePage />,
  'prompting-result': <PromptingResultPage />,
  japanese: <JapanesePage />,
  'japanese-course': <CoursePage />,
  'japanese-lesson': <LessonPage />,
  'japanese-checkpoint': <UnitCheckpointPage />,
  'japanese-statistics': <StatisticsPage />,
  'japanese-practice': <JapanesePracticePage />,
  'japanese-letters': <LettersHomePage />,
  'japanese-letters-config': <LettersConfigPage />,
  'japanese-words': <WordsHomePage />,
  'japanese-words-config': <WordsConfigPage />,
  'japanese-review': <ReviewPage />,
  'japanese-game': <GamePage />,
  'japanese-writing-game': <WritingGamePage />,
  'japanese-result': <ResultPage />,
  ...Object.fromEntries(
    TURKISH_LEVELS.flatMap((level) =>
      level.books.filter((book) => !book.comingSoon).flatMap((book) => [
        [`turkish-book-${book.id}`, <TurkishBookPage key={book.id} book={book} />],
        ...book.chapters.map((chapter) => [
          `turkish-chapter-${book.id}-${chapter.id}`,
          <TurkishChapterPage key={`${book.id}-${chapter.id}`} bookId={book.id} chapter={chapter} />,
        ]),
      ]),
    ),
  ),
  turkish: <TurkishPage />,
  'turkish-study': <TurkishStudyPage />,
  profile: <ProfileSettingsPage />,
}

export const placeholderElement = <PlaceholderPage />
