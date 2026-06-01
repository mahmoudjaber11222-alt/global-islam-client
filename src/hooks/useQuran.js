import useAsync from "./useAsync";
import { fetchSurahList } from "../service/quran";
export default function useQuran(callback) {
  const { run, loading, error } = useAsync(
    callback ? callback : fetchSurahList
  );

  async function getAllSurahsList() {
    const result = await run();
    // const { surahs } = resut;
    const { surahs } = result.data;

    return surahs;
  }
  async function getSurah(number, edition) {
    const result = await run(number, edition);
    // const { surahs } = resut;
    const data = result.data;
    console.log(error);

    return data;
  }
  return [callback ? getSurah : getAllSurahsList, loading];
}
