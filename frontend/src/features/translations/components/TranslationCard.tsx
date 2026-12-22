type TranslationCardProps = {
  translatedText: string;
  sourceText: string;
  onDelete: () => void;
  onAdd: () => void;
  isSaveDisabled: boolean;
};

export function TranslationCard({
  translatedText,
  sourceText,
  onDelete,
  onAdd,
  isSaveDisabled: isBlock,
}: TranslationCardProps) {
  return (
    <>
      <h2>{translatedText}</h2>
      <p>{sourceText}</p>
      <button onClick={onAdd} disabled={isBlock}>
        Save
      </button>
      <button onClick={onDelete}>Delete</button>
    </>
  );
}
