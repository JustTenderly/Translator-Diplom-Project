import type { TranslationResponse } from "../types/translations.types";
import { TranslationCard } from "./TranslationCard";

type TranslationListProps = {
  translations: TranslationResponse[];
  onDelete: (id: string) => void;
  onAdd: (id: string) => void;
  isSaveDisabled: boolean;
};

export function TranslationList({
  translations,
  onDelete,
  onAdd,
  isSaveDisabled: isBlock,
}: TranslationListProps) {
  return (
    <>
      {translations.map((translation) => {
        return (
          <TranslationCard
            key={translation.id}
            translatedText={translation.translatedText}
            sourceText={translation.sourceText}
            onDelete={() => onDelete(translation.id)}
            onAdd={() => onAdd(translation.id)}
            isSaveDisabled={isBlock}
          ></TranslationCard>
        );
      })}
    </>
  );
}
