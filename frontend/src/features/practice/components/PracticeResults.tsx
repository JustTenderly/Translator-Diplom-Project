type PracticeResultsProps = {
  knownFlashCardsCount: number;
  stillLearningCount: number;
  onRestart: () => void;
  onContinueLearning: () => void;
};

export function PracticeResults({
  knownFlashCardsCount,
  stillLearningCount,
  onRestart,
  onContinueLearning,
}: PracticeResultsProps) {
  return (
    <>
      <p>Practice completed!</p>
      <p>Known: {knownFlashCardsCount}</p>
      <p>Need a practice: {stillLearningCount}</p>
      <button onClick={onRestart}>Restart</button>
      <button hidden={stillLearningCount === 0} onClick={onContinueLearning}>
        Continue learning flashcards
      </button>
    </>
  );
}
