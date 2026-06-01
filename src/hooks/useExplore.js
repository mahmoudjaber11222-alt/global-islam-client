import { useEffect, useState } from "react";
import useInput from "./useInput";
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
    async function seGetPlaylist() {
      const res = await getTranslationFile(
        selectedLanguage,
        "filter_categories"
      );
      const needed = categories.map((item) => {
        const getItem = res?.default?.find((i) => i?.key === item?.key);
        return { ...item, label: getItem?.label };
      });

      setCategories(needed);
      // ar , en , cs , da , de , el, es , et , fi , fr , he , hi , id , it , ja ko, lv , ms , nl , no , pl , pt , ro , ru , sv , th , tr , uk , vi , zh
    }
    seGetPlaylist();
  }, [selectedLanguage]);
  const [searchValue, handleChange] = useInput("");
  const [firstSearch, setFirstSearch] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  // const [quranSearch, quranLoading, quranError] = useQuran(
  //   value,
  //   selectedLanguage
  // );
  const [hadithResult, setHadithResult] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [hadithSearch, hadithLoading, hadithError] = useHadith(
    selectedCategory || searchValue,
    selectedLanguage
  );

  /**  derived state  **/
  const networkError = Boolean(hadithError);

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
  async function handleHadithSearch() {
    try {
      let errMsg = null;
      if (!selectedCategory && !searchValue) {
        errMsg = "Select category OR by topic";
      } else if (!selectedCategory && searchValue.length < 5) {
        errMsg = "search topic cant be less than 5 characteres";
      }
      if (errMsg) {
        throw new Error(errMsg);
      }
      handleFirstSearch();

      const { data } = await hadithSearch(selectedCategory, selectedLanguage);

      const { result } = data;
      const formatedData = result?.map((item) => {
        return { content: item.title, headerData: { ID: item.hadith_id } };
      });
      setHadithResult(formatedData);
    } catch (err) {
      console.log(err?.message);

      handleError(err?.message);
    }
  }
  function handleHadithClick(id) {
    navigate(`/hadith/${id}`);
  }
  // useEffect hooks
  useEffect(() => {
    if (selectedCategory || searchValue) handleError("");
  }, [searchValue, selectedCategory]);
  return {
    errors: { networkError, error },
    handleres: {
      handleChange,
      handleHadithResult,
      handleCategoryChange,
      handleFirstSearch,
      handleHadithSearch,
      handleHadithClick
    },
    data: {
      categories,
      hadithResult,
      firstSearch,
      selectedCategory,
      selectedLanguage,
      searchValue
    },
    loaderes: { hadithLoading }
  };
}
