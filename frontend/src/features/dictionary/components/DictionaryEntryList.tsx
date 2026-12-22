import type { DictionaryEntryResponse } from "../types/dictionaryEntries.types";
import { DictionaryEntryCard } from "./DictionaryEntryCard";

type DictionaryEntryListProps = {
  dictionaryEntries: DictionaryEntryResponse[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  isModalOpen: boolean;
};

export function DictionaryEntryList({
  dictionaryEntries,
  onEdit,
  onDelete,
  isModalOpen,
}: DictionaryEntryListProps) {
  return (
    <>
      {dictionaryEntries.map((entry) => {
        return (
          <DictionaryEntryCard
            key={entry.id}
            sourceText={entry.sourceText}
            translatedText={entry.translatedText}
            sourceLanguage={entry.sourceLanguage}
            targetLanguage={entry.targetLanguage}
            context={entry.context}
            note={entry.note}
            onEdit={() => onEdit(entry.id)}
            onDelete={() => onDelete(entry.id)}
            isModalOpen={isModalOpen}
          ></DictionaryEntryCard>
        );
      })}
    </>
  );
}
