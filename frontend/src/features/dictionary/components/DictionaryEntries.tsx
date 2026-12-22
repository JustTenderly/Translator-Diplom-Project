import { useState } from "react";
import { useDeleteDictionaryEntry } from "../hooks/useDeleteDictionaryEntry";
import { useDictionaryEntries } from "../hooks/useDictionaryEntries";
import { useDictionaryFolders } from "../hooks/useDictionaryFolders";
import { CreateEntryForm } from "./CreateEntryForm";
import { DictionaryEntryList } from "./DictionaryEntryList";
import { EditEntryForm } from "./EditEntryForm";
import { Modal } from "./Modal";

type DictionaryEntriesProps = {
  folderId: string;
};

export function DictionaryEntries({ folderId }: DictionaryEntriesProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);

  const isModalOpen = isOpen || editingEntryId !== null;

  const dictionaryEntries = useDictionaryEntries();
  const dictionaryFolders = useDictionaryFolders();
  const deleteDictionaryEntry = useDeleteDictionaryEntry();

  const isWithoutFolder = folderId === "none";
  const targetFolderId = isWithoutFolder ? null : folderId;

  function handleDelete(id: string) {
    deleteDictionaryEntry.mutate(id);
  }

  function handleEdit(id: string) {
    setEditingEntryId(id);
  }

  if (dictionaryFolders.isError || dictionaryEntries.isError) {
    return <p>Error loading dictionary</p>;
  }

  if (dictionaryFolders.isLoading || dictionaryEntries.isLoading) {
    return <p>Loading...</p>;
  }

  if (!dictionaryFolders.data || !dictionaryEntries.data) {
    return <p>Dictionary data unavailable</p>;
  }

  const currentDictionaryFolder = dictionaryFolders.data.find(
    (folder) => folder.id === folderId,
  );

  if (!currentDictionaryFolder && !isWithoutFolder) {
    return <p>Folder not found</p>;
  }

  const currentEntries = dictionaryEntries.data.filter(
    (entry) => entry.dictionaryFolderId === targetFolderId,
  );

  const currentDictionaryEntry = currentEntries.find(
    (entry) => entry.id === editingEntryId,
  );

  const dictionaryFolderName = currentDictionaryFolder
    ? currentDictionaryFolder.name
    : "Without folder";

  return (
    <>
      <h1>Dictionary Entries</h1>
      <p>Selected folder: {dictionaryFolderName}</p>
      <p>{currentEntries.length} words</p>

      {deleteDictionaryEntry.isError && (
        <p>Failed to delete entry. Please try again.</p>
      )}
      {currentEntries.length === 0 ? (
        <>
          <h2>This folder is empty</h2>
          <p>No words have been added yet.</p>
          <CreateEntryForm
            dictionaryFolderId={targetFolderId}
          ></CreateEntryForm>
        </>
      ) : (
        <>
          <button hidden={isModalOpen} onClick={() => setIsOpen(true)}>
            Create Entry
          </button>
          <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
            <CreateEntryForm
              dictionaryFolderId={targetFolderId}
              onSuccess={() => setIsOpen(false)}
            ></CreateEntryForm>
          </Modal>
          <Modal
            isOpen={editingEntryId !== null}
            onClose={() => setEditingEntryId(null)}
          >
            {currentDictionaryEntry && (
              <EditEntryForm
                dictionaryEntry={currentDictionaryEntry}
                onSuccess={() => setEditingEntryId(null)}
              ></EditEntryForm>
            )}
          </Modal>
        </>
      )}
      <DictionaryEntryList
        dictionaryEntries={currentEntries}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isModalOpen={isModalOpen}
      ></DictionaryEntryList>
    </>
  );
}
