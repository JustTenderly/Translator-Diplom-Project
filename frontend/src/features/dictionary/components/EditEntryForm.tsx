import { useState } from "react";
import { useUpdateDictionaryEntry } from "../hooks/useUpdateDictionaryEntry";
import type { DictionaryEntryResponse } from "../types/dictionaryEntries.types";

type EditEntryFormProps = {
  dictionaryEntry: DictionaryEntryResponse;
  onSuccess: () => void;
};

type Languages = "en" | "de" | "fr" | "es" | "ru";

export function EditEntryForm({
  dictionaryEntry,
  onSuccess,
}: EditEntryFormProps) {
  const [sourceText, setSourceText] = useState<string>(
    dictionaryEntry.sourceText,
  );
  const [translatedText, setTranslatedText] = useState<string>(
    dictionaryEntry.translatedText,
  );
  const [sourceLanguage, setSourceLanguage] = useState<Languages>(
    isLanguage(dictionaryEntry.sourceLanguage)
      ? dictionaryEntry.sourceLanguage
      : "en",
  );
  const [targetLanguage, setTargetLanguage] = useState<Languages>(
    isLanguage(dictionaryEntry.targetLanguage)
      ? dictionaryEntry.targetLanguage
      : "de",
  );
  const [context, setContext] = useState<string>(dictionaryEntry.context ?? "");
  const [note, setNote] = useState<string>(dictionaryEntry.note ?? "");

  const updateDictionaryEntry = useUpdateDictionaryEntry();

  function isLanguage(value: string): value is Languages {
    return ["en", "ru", "de", "fr", "es"].includes(value);
  }

  function handleEdit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    updateDictionaryEntry.mutate(
      {
        id: dictionaryEntry.id,
        data: {
          sourceText,
          translatedText,
          sourceLanguage,
          targetLanguage,
          context,
          note,
        },
      },
      { onSuccess },
    );
  }

  return (
    <>
      <form onSubmit={handleEdit}>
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

        {updateDictionaryEntry.isError && (
          <p>Failed to update entry. Please try again.</p>
        )}

        <button type="submit" disabled={updateDictionaryEntry.isPending}>
          {updateDictionaryEntry.isPending ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </>
  );
}
