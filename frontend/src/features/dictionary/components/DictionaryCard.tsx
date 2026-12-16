type DictionaryCardProps = {
  name: string;
  description?: string | null;
  color?: string | null;
  onEdit: () => void;
  onDelete: () => void;
  isModalOpen: boolean;
};

export function DictionaryCard({
  name,
  description,
  color,
  onEdit,
  onDelete,
  isModalOpen,
}: DictionaryCardProps) {
  return (
    <>
      <h2>{name}</h2>
      <p>{description}</p>
      <p>{color}</p>
      <button type="button" disabled={isModalOpen} onClick={onEdit}>
        Edit
      </button>
      <button type="button" disabled={isModalOpen} onClick={onDelete}>
        Delete
      </button>
    </>
  );
}
