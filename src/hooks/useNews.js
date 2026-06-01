import useAsync from "./useAsync";

import { fetchNewsHeadlines } from "../service/news";
import { useEffect, useState } from "react";
import usePolling from "./usePolling";
const NEWS_FETCH_INTERVAL = 3600 * 2 * 1000;

export default function useNews() {
  const { run, loading, error } = useAsync(fetchNewsHeadlines);
  const [newsList, setNewsList] = useState([]);
  const data = usePolling(NEWS_FETCH_INTERVAL, search);

  const activeData = data?.data || newsList;

  async function search() {
    const result = await run();

    return result;
  }

  useEffect(() => {
    async function f() {
      const { data } = await search();
      setNewsList(data);
    }
    f();
  }, []);

  return [activeData, loading, error];
}
