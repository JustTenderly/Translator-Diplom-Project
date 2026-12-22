import type { DictionaryFolderResponse } from "../types/dictionaryFolders.types";
import { DictionaryCard } from "./DictionaryCard";

type DictionaryListProps = {
  dictionaryFolders: DictionaryFolderResponse[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onOpen: (id: string) => void;
  isModalOpen: boolean;
};

export function DictionaryList({
  dictionaryFolders,
  onEdit,
  onDelete,
  onOpen,
  isModalOpen,
}: DictionaryListProps) {
  return (
    <>
      {dictionaryFolders.map((dictionaryFolder) => {
        return (
          <DictionaryCard
            key={dictionaryFolder.id}
            name={dictionaryFolder.name}
            description={dictionaryFolder.description}
            color={dictionaryFolder.color}
            onEdit={() => onEdit(dictionaryFolder.id)}
            onDelete={() => onDelete(dictionaryFolder.id)}
            onOpen={() => onOpen(dictionaryFolder.id)}
            isModalOpen={isModalOpen}
          ></DictionaryCard>
        );
      })}
    </>
  );
}
