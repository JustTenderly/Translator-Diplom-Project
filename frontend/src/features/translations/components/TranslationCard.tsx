type TranslationCardProps = {
  translatedText: string;
  sourceText: string;
  onDelete: () => void;
};

export function TranslationCard({
  translatedText,
  sourceText,
  onDelete,
}: TranslationCardProps) {
  return (
    <>
      <h2>{translatedText}</h2>
      <p>{sourceText}</p>
      <button onClick={onDelete}>Delete</button>
    </>
  );
}
