import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createDictionaryEntry } from "../api/dictionaryEntries.api";

export function useCreateDictionaryEntry() {
  const queryClient = useQueryClient();
  const queryCreateDictionaryEntry = useMutation({
    mutationFn: createDictionaryEntry,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["dictionaryEntries"] }),
  });

  return queryCreateDictionaryEntry.data;
}
