import { useState } from "react";
import { useCreateDictionaryEntry } from "../features/dictionary/hooks/useCreateDictionaryEntry";
import { DictionarySaving } from "../features/translations/components/DictionarySaving";
import { TranslationList } from "../features/translations/components/TranslationList";
import { useDeleteTranslation } from "../features/translations/hooks/useDeleteTranslation";
import { useTranslate } from "../features/translations/hooks/useTranslate";
import { useTranslations } from "../features/translations/hooks/useTranslations";

type Languages = "en" | "de" | "fr" | "es" | "ru";

export function TranslationPage() {
  const [sourceText, setSourceText] = useState<string>("");
  const [sourceLanguage, setSourceLanguage] = useState<Languages>("en");
  const [targetLanguage, setTargetLanguage] = useState<Languages>("de");

  const [selectedFolder, setSelectedFolder] = useState<string>("");

  const translationsQuery = useTranslations();
  const translateMutation = useTranslate();
  const deleteMutation = useDeleteTranslation();
  const createDictionaryEntry = useCreateDictionaryEntry();

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    translateMutation.mutate({ sourceText, sourceLanguage, targetLanguage });
  }

  function handleDelete(id: string) {
    deleteMutation.mutate(id);
  }

  function isLanguage(value: string): value is Languages {
    return ["en", "ru", "de", "fr", "es"].includes(value);
  }

  function handleAdd(id: string) {
    if (!translationsQuery.data) return;

    const currentTranslation = translationsQuery.data.find(
      (translation) => translation.id === id,
    );

    if (!currentTranslation) return;

    if (selectedFolder === "") return;

    createDictionaryEntry.mutate({
      translationId: currentTranslation.id,
      dictionaryFolderId:
        selectedFolder === "none" ? undefined : selectedFolder,
      sourceText: currentTranslation.sourceText,
      translatedText: currentTranslation.translatedText,
      sourceLanguage: currentTranslation.sourceLanguage,
      targetLanguage: currentTranslation.targetLanguage,
    });
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <textarea
          required
          value={sourceText}
          onChange={(event) => setSourceText(event.target.value)}
        ></textarea>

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

        <button type="submit" disabled={translateMutation.isPending}>
          Translate
        </button>
      </form>

      {translateMutation.isError && (
        <p>Error with translate. Please try again later.</p>
      )}

      {translateMutation.isSuccess && (
        <p>Current translation: {translateMutation.data.translatedText}</p>
      )}

      <DictionarySaving
        selectedFolder={selectedFolder}
        saveSelectedFolder={setSelectedFolder}
      ></DictionarySaving>

      {deleteMutation.isError && <p>Failed to delete translation.</p>}

      <p>Translation History</p>
      {translationsQuery.isPending && <p>Loading...</p>}
      {translationsQuery.isError && <p>Error</p>}
      {translationsQuery.isSuccess && translationsQuery.data.length === 0 && (
        <p>No translations yet</p>
      )}

      {createDictionaryEntry.isSuccess && <p>Translation saved</p>}
      {createDictionaryEntry.isError && (
        <p>Can't save your translation. Please, try again later.</p>
      )}

      {translationsQuery.isSuccess && translationsQuery.data.length > 0 && (
        <TranslationList
          translations={translationsQuery.data}
          onDelete={handleDelete}
          onAdd={handleAdd}
          isSaveDisabled={
            createDictionaryEntry.isPending || selectedFolder === ""
          }
        ></TranslationList>
      )}
    </>
  );
}
