import { api } from "../../../axios/api";
import type {
  CreateDictionaryEntry,
  DictionaryEntryResponse,
  UpdateDictionaryEntry,
} from "../types/dictionaryEntries.types";

export async function createDictionaryEntry(
  data: CreateDictionaryEntry,
): Promise<DictionaryEntryResponse> {
  const response = await api.post<DictionaryEntryResponse>(
    "/dictionary-entries",
    data,
  );

  return response.data;
}

export async function getDictionaryEntry(
  id: string,
): Promise<DictionaryEntryResponse> {
  const response = await api.get<DictionaryEntryResponse>(
    `/dictionary-entries/${id}`,
  );

  return response.data;
}

export async function getDictionaryEntries(): Promise<
  DictionaryEntryResponse[]
> {
  const response = await api.get<DictionaryEntryResponse[]>(
    "/dictionary-entries",
  );

  return response.data;
}

export async function updateDictionaryEntry(
  id: string,
  data: UpdateDictionaryEntry,
): Promise<DictionaryEntryResponse> {
  const response = await api.patch<DictionaryEntryResponse>(
    `/dictionary-entries/${id}`,
    data,
  );

  return response.data;
}

export async function deleteDictionaryEntry(
  id: string,
): Promise<DictionaryEntryResponse> {
  const response = await api.delete<DictionaryEntryResponse>(
    `/dictionary-entries/${id}`,
  );

  return response.data;
}
