import { useQuery } from "@tanstack/react-query";
import { getTranslations } from "../api/translations.api";

export function useTranslations() {
  const queryTranslations = useQuery({
    queryKey: ["translations"],
    queryFn: getTranslations,
  });

  return queryTranslations;
}
