import { BookOpen, Sparkles } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import AdultAccess from "../../../components/AdultAccess";
import Content from "../../../components/Explore/Content";
import SearchBar from "../../../components/Explore/SearchBar";
import FilterBar from "../../../components/Explore/FilterBar";
import Header from "../../../components/Explore/Header";
import useExplore from "../../../hooks/useExplore";
import ContentNormal from "../../../components/Explore/ContentNormal";
import useStaticText from "../../../hooks/useStaticText";
import useLanguage from "../../../hooks/useLanguage";
import "./Explore.css";

export default function Explore() {
  const { translatedText } = useStaticText();
  const { selectedLanguage: language } = useLanguage();
  const [params, setParams] = useSearchParams();
  const advanced = params.get("mode") === "advanced";
  const ar = language === "ar";
  const modes = [
    ["normal", BookOpen, ar ? "البحث العادي" : language === "en" ? "Normal" : translatedText.switch.title.normal],
    ["advanced", Sparkles, ar ? "البحث المتقدم" : language === "en" ? "Advanced" : translatedText.switch.title.advanced]
  ];

  return (
    <section id="hadith-search" className="hs-section" aria-labelledby="hadith-heading"
      dir={["ar", "ur", "fa", "he"].includes(language) ? "rtl" : "ltr"} lang={language}>
      <div className="hs-panel">
        <Header language={language} />
        <div className="hs-body">
          <div className="hs-modes">
            {modes.map(([key, Icon, label]) => (
              <button key={key} type="button" aria-pressed={advanced === (key === "advanced")}
                onClick={() => {
                  const next = new URLSearchParams(params);
                  if (next.get("mode") === key) return;
                  next.set("mode", key);
                  setParams(next, { preventScrollReset: true });
                }}>
                <Icon size={17} />{label}
              </button>
            ))}
          </div>
          {advanced ? <AdultAccess compact><AdvancedSearch /></AdultAccess> : <ContentNormal />}
        </div>
      </div>
    </section>
  );
}

function AdvancedSearch() {
  const { data, handleres, errors, loaderes } = useExplore();
  const { translatedText } = useStaticText();
  const { categories, selectedCategory, selectedLanguage: language } = data;
  const busy = loaderes.hadithLoading;
  const selected = categories.find(item => item.key === selectedCategory);
  return (
    <>
      <p className="hs-helper">
        {language === "ar" ? "اكتب موضوعًا أو سؤالًا للبحث بالمعنى." :
          language === "en" ? "Search by topic, meaning or question." : translatedText.explore.searchBar.subtitle}
      </p>
      <SearchBar value={selected?.label ?? data.searchValue} setValue={handleres.setQuery}
        language={language} busy={busy} error={errors.error} onSearch={handleres.handleHadithSearch} />
      {errors.error && <p role="alert" id="hs-error">{errors.error}</p>}
      <FilterBar data={categories} selectedItem={selectedCategory} language={language}
        disabled={busy} onSelect={handleres.handleCategoryChange} />
      <Content data={data} busy={busy} error={errors.networkError} loadMore={handleres.loadMore}
        onClick={handleres.handleHadithClick} />
    </>
  );
}
