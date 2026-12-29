import { useDictionaryEntries } from "../../dictionary/hooks/useDictionaryEntries";
import { useDictionaryFolders } from "../../dictionary/hooks/useDictionaryFolders";

type PracticeFolderSelectionProps = {
  selectedFolder: string;
  saveSelectedFolder: (value: string) => void;
  onOpen: (id: string) => void;
};

export function PracticeFolderSelection({
  selectedFolder,
  saveSelectedFolder,
  onOpen,
}: PracticeFolderSelectionProps) {
  const dictionaryFolders = useDictionaryFolders();
  const dictionaryEntries = useDictionaryEntries();

  if (dictionaryFolders.isError || dictionaryEntries.isError) {
    return <p>Error loading dictionary</p>;
  }

  if (dictionaryFolders.isLoading || dictionaryEntries.isLoading) {
    return <p>Loading...</p>;
  }

  if (!dictionaryFolders.data || !dictionaryEntries.data) {
    return <p>Dictionary data unavailable</p>;
  }

  const isWithoutFolder = selectedFolder === "none";
  const targetFolderId = isWithoutFolder ? null : selectedFolder;

  const currentDictionaryFolder = dictionaryFolders.data.find(
    (folder) => folder.id === targetFolderId,
  );

  const currentDictionaryEntries = dictionaryEntries.data.filter(
    (entry) => entry.dictionaryFolderId === targetFolderId,
  );

  const folderName = isWithoutFolder
    ? "Without folder"
    : currentDictionaryFolder?.name;

  return (
    <>
      <select
        value={selectedFolder}
        onChange={(event) => saveSelectedFolder(event.target.value)}
      >
        <option value="">Select a folder</option>
        <option value="none">Without folder</option>
        {dictionaryFolders.data.map((dictionaryFolder) => {
          return (
            <option key={dictionaryFolder.id} value={dictionaryFolder.id}>
              {dictionaryFolder.name}
            </option>
          );
        })}
      </select>

      {selectedFolder === "" ? (
        <p>Select a folder to start practicing.</p>
      ) : (
        <p>
          Entries in folder - {folderName} :{currentDictionaryEntries.length}
        </p>
      )}

      {currentDictionaryEntries.length === 0 && selectedFolder !== "" && (
        <p>This folder is empty.</p>
      )}

      <button
        onClick={() => onOpen(selectedFolder)}
        disabled={
          selectedFolder === "" || currentDictionaryEntries.length === 0
        }
      >
        Start Practice
      </button>
    </>
  );
}
