import { useCallback } from "react";
import { searchByTerm } from "../utils/search";

function useFilter(
  list = [],
  searchTerm,
  options = { includeContent: false, includeTitles: true },
  title = "title",
  content = "content"
) {
  const { includeContent, includeTitles } = options;

  const filteredList = useCallback(() => {
    const result = searchByTerm(searchTerm, list, title, content, {
      includeContent,
      includeTitles
    });
    return result;
  }, [includeContent, includeTitles, searchTerm, list, content, title]);

  return filteredList();
}
export default useFilter;
