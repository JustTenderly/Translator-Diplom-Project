import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDictionaryFolder } from "../api/dictionaryFolders.api";

export function useCreateDictionaryFolder() {
  const queryClient = useQueryClient();
  const queryCreateDictionaryFolder = useMutation({
    mutationFn: createDictionaryFolder,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["dictionaryFolders"] }),
  });

  return queryCreateDictionaryFolder;
}
