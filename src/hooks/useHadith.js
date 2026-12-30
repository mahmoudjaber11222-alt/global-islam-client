import { useEffect, useRef, useState } from "react";
import { fetchHadithList } from "../service/hadith";
import { aiMessage } from "../service/ai";

export default function useHadith(searchTerm, language) {
  const current = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    setLoading(false);
    setError("");
    return () => {
      current.current?.abort();
      current.current = null;
    };
  }, [searchTerm, language]);

  async function search(offset) {
    if (current.current) return;
    const request = new AbortController();
    current.current = request;
    setLoading(true);
    setError("");
    try {
      const rows = await fetchHadithList(searchTerm, language, request.signal, offset);
      if (!request.signal.aborted) return rows;
    } catch (err) {
      if (!request.signal.aborted) setError({ code: err.code, message: aiMessage(err, language) });
    } finally {
      if (current.current === request) {
        current.current = null;
        setLoading(false);
      }
    }
  }
  return [search, loading, error];
}
