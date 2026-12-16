import { api } from "../../../axios/api";
import type {
  CreateDictionaryFolder,
  DictionaryFolderResponse,
  UpdateDictionaryFolder,
} from "../types/dictionaryFolders.types";

export async function createDictionaryFolder(
  data: CreateDictionaryFolder,
): Promise<DictionaryFolderResponse> {
  const response = await api.post<DictionaryFolderResponse>(
    "/dictionary-folders",
    data,
  );

  return response.data;
}

export async function getDictionaryFolders(): Promise<
  DictionaryFolderResponse[]
> {
  const response = await api.get<DictionaryFolderResponse[]>(
    "/dictionary-folders",
  );

  return response.data;
}

export async function getDictionaryFolder(
  id: string,
): Promise<DictionaryFolderResponse> {
  const response = await api.get<DictionaryFolderResponse>(
    `/dictionary-folders/${id}`,
  );

  return response.data;
}

export async function updateDictionaryFolder(
  id: string,
  data: UpdateDictionaryFolder,
): Promise<DictionaryFolderResponse> {
  const response = await api.patch<DictionaryFolderResponse>(
    `/dictionary-folders/${id}`,
    data,
  );

  return response.data;
}

export async function deleteDictionaryFolder(
  id: string,
): Promise<DictionaryFolderResponse> {
  const response = await api.delete<DictionaryFolderResponse>(
    `/dictionary-folders/${id}`,
  );

  return response.data;
}
