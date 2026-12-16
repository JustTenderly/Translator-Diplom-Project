import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteDictionaryEntry } from "../api/dictionaryEntries.api";

export function useDeleteDictionaryEntry() {
  const queryClient = useQueryClient();
  const queryDeleteDictionaryEntry = useMutation({
    mutationFn: deleteDictionaryEntry,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["dictionaryEntries"] }),
  });

  return queryDeleteDictionaryEntry;
}
