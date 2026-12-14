import { useState } from "react";
import { TranslationList } from "../features/translations/components/TranslationList";
import { useDeleteTranslation } from "../features/translations/hooks/useDeleteTranslation";
import { useTranslate } from "../features/translations/hooks/useTranslate";
import { useTranslations } from "../features/translations/hooks/useTranslations";

type Languages = "en" | "de" | "fr" | "es" | "ru";

export function TranslationPage() {
  const [sourceText, setSourceText] = useState<string>("");
  const [sourceLanguage, setSourceLanguage] = useState<Languages>("en");
  const [targetLanguage, setTargetLanguage] = useState<Languages>("de");

  const translationsQuery = useTranslations();
  const translateMutation = useTranslate();
  const deleteMutation = useDeleteTranslation();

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

      {deleteMutation.isError && <p>Failed to delete translation.</p>}

      <p>Translation History</p>
      {translationsQuery.isPending && <p>Loading...</p>}
      {translationsQuery.isError && <p>Error</p>}
      {translationsQuery.isSuccess && translationsQuery.data.length === 0 && (
        <p>No translations yet</p>
      )}

      {translationsQuery.isSuccess && translationsQuery.data.length > 0 && (
        <TranslationList
          translations={translationsQuery.data}
          onDelete={handleDelete}
        ></TranslationList>
      )}
    </>
  );
}
