import { useState } from "react";
import { CreateFolderForm } from "../features/dictionary/components/CreateFolderForm";
import { DictionaryList } from "../features/dictionary/components/DictionaryList";
import { EditFolderForm } from "../features/dictionary/components/EditFolderForm";
import { Modal } from "../features/dictionary/components/Modal";
import { useDeleteDictionaryFolder } from "../features/dictionary/hooks/useDeleteDictionaryFolder";
import { useDictionaryFolders } from "../features/dictionary/hooks/useDictionaryFolders";

export function DictionaryPage() {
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
      <h1>Dictionary</h1>
      {dictionaryFolders.isLoading && <p>Loading</p>}
      {dictionaryFolders.isError && <p>Error</p>}
      {deleteDictionaryFolder.isError && (
        <p>Failed to delete folder. Please try again.</p>
      )}
      {dictionaryFolders.isSuccess &&
        (dictionaryFolders.data.length === 0 ? (
          <>
            <CreateFolderForm></CreateFolderForm>
            <p>No Dictionary Folders yet</p>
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
            <DictionaryList
              dictionaryFolders={dictionaryFolders.data}
              onDelete={handleDelete}
              onEdit={handleEdit}
              isModalOpen={isModalOpen}
            ></DictionaryList>
          </>
        ))}
    </>
  );
}
