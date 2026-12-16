import { useState } from "react";
import { useCreateDictionaryFolder } from "../hooks/useCreateDictionaryFolder";

type CreateFolderFormProps = {
  onSuccess?: () => void;
};

export function CreateFolderForm({ onSuccess }: CreateFolderFormProps) {
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [color, setColor] = useState<string>("#6366f1");

  const createDictionaryFolder = useCreateDictionaryFolder();

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    createDictionaryFolder.mutate({ name, description, color }, { onSuccess });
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
        {createDictionaryFolder.isError && (
          <p>Failed to create folder. Please try again.</p>
        )}
        <button type="submit" disabled={createDictionaryFolder.isPending}>
          Create Folder
        </button>
      </form>
    </>
  );
}
