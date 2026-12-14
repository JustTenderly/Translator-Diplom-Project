export type TranslateRequest = {
  sourceText: string;
  sourceLanguage: string;
  targetLanguage: string;
};

export type TranslationResponse = {
  id: string;
  userId: string;
  sourceText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  provider: string | null;
  modelName: string | null;
  createdAt: string;
};

export type CreateTranslation = {
  sourceText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
};

export type UpdateTranslation = {
  sourceText?: string;
  translatedText?: string;
  sourceLanguage?: string;
  targetLanguage?: string;
};
