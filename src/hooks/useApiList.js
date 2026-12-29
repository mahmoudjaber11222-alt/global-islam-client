import { useEffect, useState } from "react";
import { api, asList } from "../service/api";

const empty = [];
export default function useApiList(path) {
  const [result, setResult] = useState(null);
  const [revision, setRevision] = useState(0);
  const current = result?.path === path && result.revision === revision;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    api(path, { signal }).then(asList).then(rows => {
      if (!signal.aborted) setResult({ path, revision, rows });
    }).catch(err => {
      if (!signal.aborted) setResult({ path, revision, error: err.message });
    });
    return () => controller.abort();
  }, [path, revision]);

  function setRows(update) {
    setResult(previous => previous?.rows && previous.path === path && previous.revision === revision
      ? { ...previous, rows: update(previous.rows) } : previous);
  }
  return {
    rows: current && result.rows || empty, setRows, loading: !current,
    error: current ? result.error : "", retry: () => setRevision(n => n + 1)
  };
}
