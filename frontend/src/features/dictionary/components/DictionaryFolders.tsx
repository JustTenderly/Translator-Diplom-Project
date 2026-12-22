import { useState } from "react";
import { useDeleteDictionaryFolder } from "../hooks/useDeleteDictionaryFolder";
import { useDictionaryFolders } from "../hooks/useDictionaryFolders";
import { CreateFolderForm } from "./CreateFolderForm";
import { DictionaryCard } from "./DictionaryCard";
import { DictionaryList } from "./DictionaryList";
import { EditFolderForm } from "./EditFolderForm";
import { Modal } from "./Modal";

type DictionaryFoldersProps = {
  onOpen: (id: string) => void;
};

export function DictionaryFolders({ onOpen }: DictionaryFoldersProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);

  const isModalOpen = isOpen || editingFolderId !== null;

  const dictionaryFolders = useDictionaryFolders();
  const deleteDictionaryFolder = useDeleteDictionaryFolder();

  function handleDelete(id: string) {
    deleteDictionaryFolder.mutate(id);
  }

  function handleEdit(id: string) {
    setEditingFolderId(id);
  }

  const dictionaryFolder = dictionaryFolders.data?.find(
    (folder) => folder.id === editingFolderId,
  );

  return (
    <>
      {dictionaryFolders.isLoading && <p>Loading</p>}
      {dictionaryFolders.isError && <p>Error</p>}
      {deleteDictionaryFolder.isError && (
        <p>Failed to delete folder. Please try again.</p>
      )}
      {dictionaryFolders.isSuccess && (
        <>
          {dictionaryFolders.data.length === 0 ? (
            <>
              <h2>Folders are empty</h2>
              <p>No folders have been added yet.</p>
              <CreateFolderForm></CreateFolderForm>
            </>
          ) : (
            <>
              <button disabled={isModalOpen} onClick={() => setIsOpen(true)}>
                Create Folder
              </button>
              <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <CreateFolderForm
                  onSuccess={() => setIsOpen(false)}
                ></CreateFolderForm>
              </Modal>
              <Modal
                isOpen={editingFolderId !== null}
                onClose={() => setEditingFolderId(null)}
              >
                {dictionaryFolder && (
                  <EditFolderForm
                    dictionaryFolder={dictionaryFolder}
                    onSuccess={() => setEditingFolderId(null)}
                  ></EditFolderForm>
                )}
              </Modal>
            </>
          )}
          <DictionaryCard
            name="Without folder"
            description="Quickly save words and translations without assigning them to a specific folder."
            onOpen={() => onOpen("none")}
            isModalOpen={isModalOpen}
          ></DictionaryCard>
          <DictionaryList
            dictionaryFolders={dictionaryFolders.data}
            onDelete={handleDelete}
            onEdit={handleEdit}
            onOpen={onOpen}
            isModalOpen={isModalOpen}
          ></DictionaryList>
        </>
      )}
    </>
  );
}
