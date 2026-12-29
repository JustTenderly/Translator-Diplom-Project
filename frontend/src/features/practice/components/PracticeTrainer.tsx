import { useState } from "react";
import type { DictionaryEntryResponse } from "../../dictionary/types/dictionaryEntries.types";
import type { PracticeAnswer } from "../types/practice.types";
import { PracticeCard } from "./PracticeCard";
import { PracticeResults } from "./PracticeResults";

type PracticeTrainerProps = {
  currentDictionaryEntries: DictionaryEntryResponse[];
};

export function PracticeTrainer({
  currentDictionaryEntries,
}: PracticeTrainerProps) {
  const [sessionEntries, setSessionEntries] = useState<
    DictionaryEntryResponse[]
  >(() => [...currentDictionaryEntries]);

  const [indexEntry, setIndexEntry] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const [answers, setAnswers] = useState<PracticeAnswer[]>([]);

  const totalEntries = sessionEntries.length;

  if (totalEntries === 0) {
    return <p>This folder is empty.</p>;
  }

  const knownFlashCards = answers.filter((answer) => answer.isKnown);
  const stillLearning = answers.filter((answer) => !answer.isKnown);

  const isCompleted = indexEntry >= totalEntries;

  if (isCompleted) {
    return (
      <PracticeResults
        knownFlashCardsCount={knownFlashCards.length}
        stillLearningCount={stillLearning.length}
        onRestart={handleRestart}
        onContinueLearning={handleContinueLearning}
      ></PracticeResults>
    );
  }

  const currentEntry = sessionEntries[indexEntry];

  if (!currentEntry) {
    return <p>Word unavailable.</p>;
  }

  function resetRound() {
    setAnswers([]);
    setIndexEntry(0);
    setIsFlipped(false);
  }

  function handleRestart() {
    setSessionEntries([...currentDictionaryEntries]);
    resetRound();
  }

  function handleContinueLearning() {
    setSessionEntries((prev) =>
      prev.filter((entry) =>
        stillLearning.some(
          (learningEntry) => entry.id === learningEntry.entryId,
        ),
      ),
    );
    resetRound();
  }

  function handleAnswer(isKnown: boolean) {
    setIndexEntry((prev) => prev + 1);
    setIsFlipped(false);
    setAnswers((prev) => [...prev, { entryId: currentEntry.id, isKnown }]);
  }

  function handleFlipped() {
    setIsFlipped((prev) => !prev);
  }

  return (
    <>
      <p>length: {totalEntries}</p>
      <PracticeCard
        isFlipped={isFlipped}
        indexEntry={indexEntry}
        totalEntries={totalEntries}
        currentEntry={currentEntry}
        onFlipped={handleFlipped}
        onAnswer={handleAnswer}
      ></PracticeCard>
    </>
  );
}
