import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateDictionaryEntry } from "../api/dictionaryEntries.api";
import type { UpdateDictionaryEntry } from "../types/dictionaryEntries.types";

export function useUpdateDictionaryEntry() {
  const queryClient = useQueryClient();
  const queryUpdateDictionaryEntry = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateDictionaryEntry }) =>
      updateDictionaryEntry(id, data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["dictionaryEntries"] }),
  });

  return queryUpdateDictionaryEntry;
}
