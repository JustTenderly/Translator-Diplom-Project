import { useSearchParams } from "react-router";
import { DictionaryEntries } from "../features/dictionary/components/DictionaryEntries";
import { DictionaryFolders } from "../features/dictionary/components/DictionaryFolders";

export function DictionaryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const folderId = searchParams.get("folder");

  function handleOnOpen(id: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      next.set("folder", id);

      return next;
    });
  }

  function handleOnBack() {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      next.delete("folder");

      return next;
    });
  }
  return (
    <>
      <h1>Dictionary</h1>
      {folderId === null ? (
        <DictionaryFolders onOpen={handleOnOpen}></DictionaryFolders>
      ) : (
        <>
          <button onClick={handleOnBack}>Go back</button>
          <DictionaryEntries
            key={folderId}
            folderId={folderId}
          ></DictionaryEntries>
        </>
      )}
    </>
  );
}
