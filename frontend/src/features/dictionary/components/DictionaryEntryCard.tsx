type DictionaryEntryCardProps = {
  sourceText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  context?: string | null;
  note?: string | null;
  onEdit?: () => void;
  onDelete?: () => void;
  isModalOpen: boolean;
};

export function DictionaryEntryCard({
  sourceText,
  translatedText,
  sourceLanguage,
  targetLanguage,
  context,
  note,
  onEdit,
  onDelete,
  isModalOpen,
}: DictionaryEntryCardProps) {
  return (
    <>
      <h2>{translatedText}</h2>
      <h3>{sourceText}</h3>
      <p>{sourceLanguage}</p>
      <p>{targetLanguage}</p>

      <p>{context}</p>
      <p>{note}</p>

      {onEdit && onDelete && (
        <>
          <button type="button" disabled={isModalOpen} onClick={onEdit}>
            Edit
          </button>
          <button type="button" disabled={isModalOpen} onClick={onDelete}>
            Delete
          </button>
        </>
      )}
    </>
  );
}
