import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateDictionaryFolder } from "../api/dictionaryFolders.api";
import type { UpdateDictionaryFolder } from "../types/dictionaryFolders.types";

export function useUpdateDictionaryFolder() {
  const queryClient = useQueryClient();
  const queryUpdateDictionaryFolder = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateDictionaryFolder }) =>
      updateDictionaryFolder(id, data),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["dictionaryFolders"],
      }),
  });

  return queryUpdateDictionaryFolder;
}
