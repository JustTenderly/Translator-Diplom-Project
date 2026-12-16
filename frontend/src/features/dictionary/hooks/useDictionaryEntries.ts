import { useQuery } from "@tanstack/react-query";
import { getDictionaryEntries } from "../api/dictionaryEntries.api";

export function useDictionaryEntries() {
  const queryDictionaryEntries = useQuery({
    queryKey: ["dictionaryEntries"],
    queryFn: getDictionaryEntries,
  });

  return queryDictionaryEntries;
}
