import { useState } from "react";
import { useUpdateDictionaryFolder } from "../hooks/useUpdateDictionaryFolder";
import type { DictionaryFolderResponse } from "../types/dictionaryFolders.types";

type EditFolderFormProps = {
  dictionaryFolder: DictionaryFolderResponse;
  onSuccess: () => void;
};

export function EditFolderForm({
  dictionaryFolder,
  onSuccess,
}: EditFolderFormProps) {
  const [name, setName] = useState<string>(dictionaryFolder.name);
  const [description, setDescription] = useState<string>(
    dictionaryFolder.description ?? "",
  );
  const [color, setColor] = useState<string>(
    dictionaryFolder.color ?? "#6366f1",
  );

  const updateDictionaryFolder = useUpdateDictionaryFolder();

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    updateDictionaryFolder.mutate(
      {
        id: dictionaryFolder.id,
        data: { name, description, color },
      },
      { onSuccess },
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          required
          placeholder="Folder name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        ></input>
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        ></input>
        <input
          type="color"
          placeholder="Folder color (optional)"
          value={color}
          onChange={(event) => setColor(event.target.value)}
        ></input>
        {updateDictionaryFolder.isError && (
          <p>Failed to update folder. Please try again.</p>
        )}
        <button type="submit" disabled={updateDictionaryFolder.isPending}>
          Update Folder
        </button>
      </form>
    </>
  );
}
