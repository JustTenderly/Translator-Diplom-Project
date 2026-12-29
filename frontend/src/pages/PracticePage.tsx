import { useState } from "react";
import { useSearchParams } from "react-router";
import { PracticeFolderSelection } from "../features/practice/components/PracticeFolderSelection";
import { PracticeSession } from "../features/practice/components/PracticeSession";

export function PracticePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const practiceFolderId = searchParams.get("practice");

  const [selectedFolder, setSelectedFolder] = useState<string>("");

  function handleOnOpen(id: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      next.set("practice", id);

      return next;
    });
  }

  function handleOnBack() {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      next.delete("practice");

      return next;
    });
  }
  return (
    <>
      <h1>Practice Page</h1>

      {practiceFolderId === null ? (
        <PracticeFolderSelection
          selectedFolder={selectedFolder}
          saveSelectedFolder={setSelectedFolder}
          onOpen={handleOnOpen}
        ></PracticeFolderSelection>
      ) : (
        <>
          <button onClick={handleOnBack}>Go back</button>
          <PracticeSession
            key={practiceFolderId}
            practiceFolderId={practiceFolderId}
          ></PracticeSession>
        </>
      )}
    </>
  );
}
