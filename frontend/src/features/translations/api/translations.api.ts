import { api } from "../../../axios/api";
import type {
  CreateTranslation,
  TranslateRequest,
  TranslationResponse,
  UpdateTranslation,
} from "../types/translations.types";

export async function translateText(
  data: TranslateRequest,
): Promise<TranslationResponse> {
  const response = await api.post<TranslationResponse>("/ai/translate", data);

  return response.data;
}

export async function getTranslations(): Promise<TranslationResponse[]> {
  const response = await api.get<TranslationResponse[]>("/translations");

  return response.data;
}

export async function getTranslation(id: string): Promise<TranslationResponse> {
  const response = await api.get<TranslationResponse>(`/translations/${id}`);

  return response.data;
}

export async function createTranslation(
  data: CreateTranslation,
): Promise<TranslationResponse> {
  const response = await api.post<TranslationResponse>("/translations", data);

  return response.data;
}

export async function updateTranslation(
  id: string,
  data: UpdateTranslation,
): Promise<TranslationResponse> {
  const response = await api.patch<TranslationResponse>(
    `/translations/${id}`,
    data,
  );

  return response.data;
}

export async function deleteTranslation(
  id: string,
): Promise<TranslationResponse> {
  const response = await api.delete<TranslationResponse>(`/translations/${id}`);

  return response.data;
}
