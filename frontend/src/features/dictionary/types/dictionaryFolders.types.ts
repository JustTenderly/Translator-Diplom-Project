export type CreateDictionaryFolder = {
  name: string;
  description?: string;
  color?: string;
};

export type UpdateDictionaryFolder = {
  name?: string;
  description?: string;
  color?: string;
};

export type DictionaryFolderResponse = {
  name: string;
  description: string | null;
  color: string | null;
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
};
