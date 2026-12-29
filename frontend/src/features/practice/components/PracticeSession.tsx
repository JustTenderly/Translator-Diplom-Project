import { useDictionaryEntries } from "../../dictionary/hooks/useDictionaryEntries";
import { useDictionaryFolders } from "../../dictionary/hooks/useDictionaryFolders";
import { PracticeTrainer } from "./PracticeTrainer";

type PracticeSessionProps = {
  practiceFolderId: string;
};

export function PracticeSession({ practiceFolderId }: PracticeSessionProps) {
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

  const isWithoutFolder = practiceFolderId === "none";
  const targetFolderId = isWithoutFolder ? null : practiceFolderId;

  const currentDictionaryFolder = dictionaryFolders.data.find(
    (folder) => folder.id === targetFolderId,
  );

  if (!isWithoutFolder && !currentDictionaryFolder) {
    return <p>Folder not found.</p>;
  }

  const currentDictionaryEntries = dictionaryEntries.data.filter(
    (entry) => entry.dictionaryFolderId === targetFolderId,
  );

  const folderName = isWithoutFolder
    ? "Without folder"
    : currentDictionaryFolder?.name;

  return (
    <>
      <p>current folder - {folderName}</p>
      <PracticeTrainer
        currentDictionaryEntries={currentDictionaryEntries}
      ></PracticeTrainer>
    </>
  );
}
