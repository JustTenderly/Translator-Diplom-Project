import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTranslation } from "../api/translations.api";

export function useDeleteTranslation() {
  const queryClient = useQueryClient();
  const queryDeleteTranslation = useMutation({
    mutationFn: deleteTranslation,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["translations"] }),
  });

  return queryDeleteTranslation;
}
