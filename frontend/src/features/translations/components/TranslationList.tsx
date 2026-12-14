import type { TranslationResponse } from "../types/translations.types";
import { TranslationCard } from "./TranslationCard";

type TranslationListProps = {
  translations: TranslationResponse[];
  onDelete: (id: string) => void;
};

export function TranslationList({
  translations,
  onDelete,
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
          ></TranslationCard>
        );
      })}
    </>
  );
}
