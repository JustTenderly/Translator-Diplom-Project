import { useMutation, useQueryClient } from "@tanstack/react-query";
import { translateText } from "../api/translations.api";

export function useTranslate() {
  const queryClient = useQueryClient();
  const queryTranslate = useMutation({
    mutationFn: translateText,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["translations"] }),
  });

  return queryTranslate;
}
