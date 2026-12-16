import { useQuery } from "@tanstack/react-query";
import { getDictionaryFolders } from "../api/dictionaryFolders.api";

export function useDictionaryFolders() {
  const queryDictionaryFolders = useQuery({
    queryKey: ["dictionaryFolders"],
    queryFn: getDictionaryFolders,
  });

  return queryDictionaryFolders;
}
