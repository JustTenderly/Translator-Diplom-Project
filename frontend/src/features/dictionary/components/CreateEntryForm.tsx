import React, { useState } from "react";
import { useCreateDictionaryEntry } from "../hooks/useCreateDictionaryEntry";

type CreateEntryFormProps = {
  onSuccess?: () => void;
  dictionaryFolderId: string | null;
};

export type Languages = "en" | "de" | "fr" | "es" | "ru";

export function CreateEntryForm({
  onSuccess,
  dictionaryFolderId,
}: CreateEntryFormProps) {
  const [sourceText, setSourceText] = useState<string>("");
  const [translatedText, setTranslatedText] = useState<string>("");
  const [sourceLanguage, setSourceLanguage] = useState<Languages>("en");
  const [targetLanguage, setTargetLanguage] = useState<Languages>("de");
  const [context, setContext] = useState<string>("");
  const [note, setNote] = useState<string>("");

  const createDictionaryEntry = useCreateDictionaryEntry();

  function isLanguage(value: string): value is Languages {
    return ["en", "ru", "de", "fr", "es"].includes(value);
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    createDictionaryEntry.mutate(
      {
        dictionaryFolderId: dictionaryFolderId ?? undefined,
        sourceText,
        translatedText,
        sourceLanguage,
        targetLanguage,
        context,
        note,
      },
      { onSuccess },
    );
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          required
          type="text"
          value={sourceText}
          onChange={(event) => setSourceText(event.target.value)}
        />

        <input
          required
          type="text"
          value={translatedText}
          onChange={(event) => setTranslatedText(event.target.value)}
        ></input>

        <select
          value={sourceLanguage}
          onChange={(event) => {
            const value = event.target.value;

            if (isLanguage(value)) {
              setSourceLanguage(value);
            }
          }}
        >
          <option value={"en"}>English</option>
          <option value={"de"}>German</option>
          <option value={"fr"}>French</option>
          <option value={"es"}>Spanish</option>
          <option value={"ru"}>Russian</option>
        </select>

        <select
          value={targetLanguage}
          onChange={(event) => {
            const value = event.target.value;

            if (isLanguage(value)) {
              setTargetLanguage(value);
            }
          }}
        >
          <option value={"en"}>English</option>
          <option value={"de"}>German</option>
          <option value={"fr"}>French</option>
          <option value={"es"}>Spanish</option>
          <option value={"ru"}>Russian</option>
        </select>

        <input
          type="text"
          value={context}
          onChange={(event) => setContext(event.target.value)}
        />

        <input
          type="text"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />

        {createDictionaryEntry.isError && (
          <p>Failed to create entry. Please try again.</p>
        )}

        <button type="submit" disabled={createDictionaryEntry.isPending}>
          Create Entry
        </button>
      </form>
    </>
  );
}
