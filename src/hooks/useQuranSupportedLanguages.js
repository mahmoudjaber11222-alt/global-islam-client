import useAsync from "./useAsync";
import { fetchSupportedLanguages } from "../service/quran";
export default function useQuranSupportedLanguages(language) {
  const { run, loading, error } = useAsync(fetchSupportedLanguages);

  async function getSupportedLanguages(language) {
    const result = await run(language);
    // const { surahs } = resut;
    const { data } = result;

    return data;
  }

  return [getSupportedLanguages, loading];
}
