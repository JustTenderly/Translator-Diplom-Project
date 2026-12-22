type DictionaryCardProps = {
  name: string;
  description?: string | null;
  color?: string | null;
  onEdit?: () => void;
  onDelete?: () => void;
  onOpen: () => void;
  isModalOpen: boolean;
};

export function DictionaryCard({
  name,
  description,
  color,
  onEdit,
  onDelete,
  onOpen,
  isModalOpen,
}: DictionaryCardProps) {
  return (
    <>
      <h2>{name}</h2>
      <p>{description}</p>
      <p>{color}</p>
      <button type="button" disabled={isModalOpen} onClick={onOpen}>
        Open
      </button>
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
