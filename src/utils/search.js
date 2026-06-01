// take list of cards , return filtered list contains the cards that matchs the searchtext
export function searchByTerm(
  searchTerm = "",
  list = [],
  titleLabel = "title",
  contentLabel = "content",
  options = {
    includeTitles: true,
    includeContent: true
  }
) {
  const { includeTitles, includeContent } = options;
  const result = list.filter((item) => {
    const title = item[titleLabel];
    const content = item[contentLabel];
    const filterByTitle =
      includeTitles && title.toLowerCase()?.includes(searchTerm.toLowerCase());
    const filterByContent =
      includeContent &&
      content.toLowerCase()?.includes(searchTerm.toLowerCase());

    // satsfied the filters .
    const sats = filterByTitle || filterByContent;

    return sats;
  });
  return result;
}
