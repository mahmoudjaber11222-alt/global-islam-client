import { useEffect, useState } from "react";
import { getTranslationFile } from "../utils/filter";
const DEFAULTS_LANGUAGES = ["ar", "en"];

function getArticleHeaderImage(id) {
  switch (id) {
    case "article-islamic-history-001": {
      return "https://4kwallpapers.com/images/walls/thumbs_3t/10822.jpg";
    }
    case "article-woman-islam-001": {
      return "https://images.openai.com/static-rsc-4/szIGb8jOvy8v-gDemh1bD2Mg8Cyh4b0nUJgHjzKrWQfT-xJx_5T8ZRuDSDtefujjeQP2gyt1XuQVGJeHvwN7hsDVYZqQgQKa1VO0SlZCTHrwQdlUMqqT8AwtdeMyh9eV7BoFsq1JARSlqNNDCz8eP8w28A8VGPhplU78GIqZOUyxQHRtIP49h8SLk-iIybN-?purpose=inline";
    }
    case "article-salat-how-to-pray-001": {
      return "https://4kwallpapers.com/images/walls/thumbs/10849.jpg";
    }
    case "article-tahara-wudu-002": {
      return "https://images.openai.com/static-rsc-4/5UKB4tQOLpN1jXUcuZpsYqHRpKRh6NF7IR665i0hW-XkrrxFhHj9ihOiHQtkdUvcazesIKgoLdJJlrS0n_wvE6U7kREq7Ni_RpGKRRebILe0ZStbhpqPSdD-3HmVpf9tb_bS04-Nfr7j4MfxVOZvS5FNLT3QTIyzxbf6AidZeWnjqygGpllnphL_jS8EPH2d?purpose=inline";
    }
    default: {
      return "https://4kwallpapers.com/images/walls/thumbs_3t/10822.jpg";
    }
  }
}
function getArticleResources(id) {
  switch (id) {
    case "article-islamic-history-001": {
      return [
        "https://www.history.com/articles/islam",
  "https://smarthistory.org/introduction-to-islam/",
  "https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-one/the-prophet-muhammad-and-the-origins-of-islam"
      ];
    }
    case "article-woman-islam-001": {
      return [
      
  "https://seekersguidance.org/answers/shafii-fiqh/can-women-student-representatives/",
  "https://en.wikipedia.org/wiki/Women_in_Islam",
  "https://theconversation.com/what-does-the-quran-say-about-the-rights-and-status-of-women-247792"

      ];
    }
    case "article-salat-how-to-pray-001": {
      return [
        "https://www.mymasjid.ca/beginners-guide-learn-pray-salah/chapter-4/",
  "https://www.islamic-relief.org.uk/resources/knowledge-base/five-pillars-of-islam/salah/how-to-pray-salah/"
      ];
    }
    case "article-tahara-wudu-002": {
      return [
      
  "https://islamonline.net/en/what-is-wudu-islamic-ablution-guide/",
  "https://azharelquran.com/blog/wudu-step-by-step"

      ];
    }
    default: {
      return [];
    }
  }
}

export default function useArticle(selectedLanguage, articleId, folderName) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  const article = data?.find((item) => item.id === articleId);

  const img = getArticleHeaderImage(articleId);
  const resources = getArticleResources(articleId);
  useEffect(() => {
    let ignore = false;
    setData([]);
    setLoading(true);
    setFailed(false);
    async function load() {
      try {
        const { default: rows } = await getTranslationFile(selectedLanguage, folderName);
        if (!Array.isArray(rows)) throw new Error();
        if (!ignore) setData(rows);
      } catch {
        if (!ignore) setFailed(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [attempt, selectedLanguage, folderName]);

  return [data, loading, img, article, resources, failed, () => retry(n => n + 1)];
}
