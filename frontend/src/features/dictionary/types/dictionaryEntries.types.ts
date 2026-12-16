export type CreateDictionaryEntry = {
  sourceText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  context?: string;
  note?: string;
  dictionaryFolderId?: string;
  translationId?: string;
};

export type UpdateDictionaryEntry = {
  sourceText?: string;
  translatedText?: string;
  sourceLanguage?: string;
  targetLanguage?: string;
  context?: string;
  note?: string;
  dictionaryFolderId?: string | null;
  translationId?: string;
};

export type DictionaryEntryResponse = {
  sourceText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  context: string | null;
  note: string | null;
  dictionaryFolderId: string | null;
  translationId: string | null;
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
};
