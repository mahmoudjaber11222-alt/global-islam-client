import { useEffect, useState } from "react";

import useLanguage from "./useLanguage";
import useHadith from "./useHadith";
// import useQuran from "../../../hooks/useQuran";

import {
  Heart,
  HandHeart,
  BookOpen,
  Moon,
  Sun,
  Users,
  Scale,
  ShoppingCart,
  Utensils,
  Feather,
  GraduationCap,
  Sparkles,
  Landmark,
  AlertTriangle,
  Clock,
  Droplet
} from "lucide-react";
import { useNavigate } from "react-router";
import { getTranslationFile } from "../utils/filter";
const categoriesD = [
  { label: "Worship", key: "worship", icon: Heart, theme: "emerald" },
  { label: "Prayer", key: "prayer", icon: Sun, theme: "ocean" },
  { label: "Fasting", key: "fasting", icon: Moon, theme: "midnight" },
  { label: "Zakat", key: "zakat", icon: HandHeart, theme: "amber" },
  { label: "Hajj", key: "hajj", icon: Landmark, theme: "slate" },
  { label: "Du’a", key: "supplication", icon: Sparkles, theme: "violet" },

  {
    label: "Purification",
    key: "purification",
    icon: Droplet,
    theme: "teal"
  },
  { label: "Family", key: "family", icon: Users, theme: "rose" },
  { label: "Ethics", key: "ethics", icon: Feather, theme: "lime" },
  {
    label: "Transactions",
    key: "transactions",
    icon: ShoppingCart,
    theme: "sunset"
  },
  {
    label: "Knowledge",
    key: "knowledge",
    icon: GraduationCap,
    theme: "indigo"
  },
  {
    label: "Spirituality",
    key: "spirituality",
    icon: Sparkles,
    theme: "violet"
  },
  { label: "Justice", key: "justice", icon: Scale, theme: "slate" },
  {
    label: "End Times",
    key: "day of judgment",
    icon: AlertTriangle,
    theme: "midnight"
  }
];
export default function useExplore() {
  const { selectedLanguage } = useLanguage();
  /**  component's state  **/
  const [categories, setCategories] = useState(categoriesD);

  useEffect(() => {
    let ignore = false;
    async function seGetPlaylist() {
      const res = await getTranslationFile(
        selectedLanguage,
        "filter_categories"
      );
      const needed = categoriesD.map((item) => {
        const getItem = res?.default?.find((i) => i?.key === item?.key);
        return { ...item, label: getItem?.label || item.label };
      });

      if (!ignore) setCategories(needed);
    }
    seGetPlaylist().catch(() => {
      if (!ignore) setCategories(categoriesD);
    });
    return () => { ignore = true; };
  }, [selectedLanguage]);
  const [searchValue, setSearchValue] = useState("");
  const [firstSearch, setFirstSearch] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  // const [quranSearch, quranLoading, quranError] = useQuran(
  //   value,
  //   selectedLanguage
  // );
  const [hadithResult, setHadithResult] = useState(null);
  const [next, setNext] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  useEffect(() => { setSelectedCategory(""); }, [selectedLanguage]);

  const [hadithSearch, hadithLoading, hadithError] = useHadith(
    categories.find(item => item.key === selectedCategory)?.label || selectedCategory || searchValue.trim(),
    selectedLanguage
  );

  /**  derived state  **/
  const networkError = hadithError;

  /**  handleres  **/
  function handleHadithResult(hadithData) {
    setHadithResult(hadithData);
  }
  function handleCategoryChange(key) {
    if (key === selectedCategory) {
      setSelectedCategory(null);
    } else setSelectedCategory(key);
  }
  function handleFirstSearch() {
    setFirstSearch(false);
  }
  function handleError(err) {
    setError(err);
  }
  async function searchPage(offset) {
    try {
      let errMsg = null;
      if (hadithLoading) return;
      handleError("");
      if (!selectedCategory && !searchValue.trim()) {
        errMsg = selectedLanguage === "ar" ? "اختر فئة أو اكتب موضوعًا." : "Select a category or enter a topic.";
      } else if (!selectedCategory && searchValue.trim().length < 2) {
        errMsg = selectedLanguage === "ar" ? "أدخل حرفين على الأقل." : "Enter at least two characters.";
      }
      if (errMsg) {
        throw new Error(errMsg);
      }
      handleFirstSearch();

      if (!offset) {
        setNext(null);
        setHadithResult(null);
      }
      const result = await hadithSearch(offset);
      if (!result) return;
      const formatedData = result.rows.map((item) => {
        return { content: item.title, headerData: { ID: item.hadith_id } };
      });
      setHadithResult(previous => offset ? [...(previous || []), ...formatedData] : formatedData);
      setNext(result.next);
    } catch (err) {

      handleError(err?.message);
    }
  }
  function handleHadithClick(id) {
    navigate(`/hadith/${id}`);
  }
  // useEffect hooks
  useEffect(() => {
    handleError("");
    setFirstSearch(true);
    setNext(null);
    setHadithResult(null);
  }, [searchValue, selectedCategory, selectedLanguage]);
  return {
    errors: { networkError, error },
    handleres: {
      setQuery(value) {
        setSelectedCategory("");
        setSearchValue(value);
      },
      handleHadithResult,
      handleCategoryChange,
      handleFirstSearch,
      handleHadithSearch: () => searchPage(0),
      loadMore: () => searchPage(next),
      handleHadithClick
    },
    data: {
      categories,
      next,
      hadithResult,
      firstSearch,
      selectedCategory,
      selectedLanguage,
      searchValue
    },
    loaderes: { hadithLoading }
  };
}
