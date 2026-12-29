import type { DictionaryEntryResponse } from "../../dictionary/types/dictionaryEntries.types";

type PracticeCardProps = {
  isFlipped: boolean;
  indexEntry: number;
  totalEntries: number;
  currentEntry: DictionaryEntryResponse;
  onFlipped: () => void;
  onAnswer: (value: boolean) => void;
};

export function PracticeCard({
  isFlipped,
  indexEntry,
  totalEntries,
  currentEntry,
  onFlipped,
  onAnswer,
}: PracticeCardProps) {
  return (
    <>
      <div>
        {isFlipped === false ? (
          <>
            <p>{currentEntry.targetLanguage}</p>
            <p>{currentEntry.translatedText}</p>
          </>
        ) : (
          <>
            <p>{currentEntry.sourceLanguage}</p>
            <p>{currentEntry.sourceText}</p>
          </>
        )}
        <p>
          {indexEntry + 1} | {totalEntries}
        </p>
        <button onClick={onFlipped}>Flip</button>
      </div>
      <button onClick={() => onAnswer(false)}>Still learning</button>
      <button onClick={() => onAnswer(true)}>I know it</button>
    </>
  );
}
