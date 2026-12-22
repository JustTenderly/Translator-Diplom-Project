import { useDictionaryFolders } from "../../dictionary/hooks/useDictionaryFolders";

type DictionarySavingProps = {
  selectedFolder: string;
  saveSelectedFolder: (value: string) => void;
};

export function DictionarySaving({
  selectedFolder,
  saveSelectedFolder,
}: DictionarySavingProps) {
  const dictionaryFolders = useDictionaryFolders();

  if (!dictionaryFolders || !dictionaryFolders.data) {
    return <p>Folders not found.</p>;
  }

  const dictionaryFolderData = dictionaryFolders.data;

  return (
    <>
      {dictionaryFolders.isLoading && <p>Loading</p>}
      {dictionaryFolders.isError && <p>Error</p>}

      {dictionaryFolders.isSuccess && (
        <select
          value={selectedFolder}
          onChange={(event) => saveSelectedFolder(event.target.value)}
        >
          <option value="">Select a folder</option>
          <option value="none">Without folder</option>
          {dictionaryFolderData.map((dictionaryFolder) => {
            return (
              <option key={dictionaryFolder.id} value={dictionaryFolder.id}>
                {dictionaryFolder.name}
              </option>
            );
          })}
        </select>
      )}
    </>
  );
}
