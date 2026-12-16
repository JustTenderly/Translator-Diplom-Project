import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteDictionaryFolder } from "../api/dictionaryFolders.api";

export function useDeleteDictionaryFolder() {
  const queryClient = useQueryClient();
  const queryDeleteDictionaryFolder = useMutation({
    mutationFn: deleteDictionaryFolder,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["dictionaryFolders"] }),
        queryClient.invalidateQueries({ queryKey: ["dictionaryEntries"] }),
      ]),
  });

  return queryDeleteDictionaryFolder;
}
