import SectionTitle from "../../../components/common/SectionTitle";
import StyledBackground from "../../../components/StyledBackground";
import SearchInput from "../../../components/common/Input/SearchInput";
import SelectInput from "../../../components/common/Input/SelectInput";
import Button from "../../../components/common/Button";
import SearchableList from "../../../components/common/List/SearchableList";
import Toast from "../../../components/common/Toast";
import Loader from "../../../components/common/Loader";

import Content from "../../../components/Explore/Content";
import SearchBar from "../../../components/Explore/SearchBar";
import FilterBar from "../../../components/Explore/FilterBar";
import Header from "../../../components/Explore/Header";
import useExplore from "../../../hooks/useExplore";
import { Droplet, Sparkles, Filter } from "lucide-react";
import Navbar from "../../../components/Navbar";
import useLanguage from "../../../hooks/useLanguage";
import useMention from "../../../hooks/useMention";
import ContentNormal from "../../../components/Explore/ContentNormal";

import { useSearchParams } from "react-router-dom";
import useStaticText from "../../../hooks/useStaticText";

function Explore() {
  const { selectedLanguage } = useLanguage();
  const { data, handleres, errors, loaderes } = useExplore(selectedLanguage);
  const { translatedText } = useStaticText();
  const [searchParams, setSearchParams] = useSearchParams();

  // ================= MODE FROM URL =================
  const mode = searchParams.get("mode") || "normal";
  const advanceMode = mode === "advanced";

  const setMode = (newMode) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("mode", newMode);
      return params;
    });
  };

  const toggleMode = () => {
    setMode(advanceMode ? "normal" : "advanced");
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-6">
        <Header />

        {/* ================= MODE SWITCH ================= */}
        <div className="flex items-center justify-between bg-white/70 backdrop-blur-md border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <div
              className={`p-2 rounded-xl ${
                advanceMode ? "bg-blue-100" : "bg-gray-100"
              }`}
            >
              {advanceMode ? (
                <Sparkles className="w-4 h-4 text-blue-600" />
              ) : (
                <Filter className="w-4 h-4 text-gray-600" />
              )}
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-800">
                {advanceMode
                  ? translatedText?.switch?.title?.advanced
                  : translatedText?.switch?.title?.normal}
              </p>

              <p className="text-xs text-gray-500">
                {advanceMode
                  ? translatedText?.switch?.description?.advanced
                  : translatedText?.switch?.description?.normal}
              </p>
            </div>
          </div>

          {/* Toggle */}
          <button
            onClick={toggleMode}
            className={`relative w-14 h-8 flex items-center rounded-full transition-colors duration-300 ${
              advanceMode ? "bg-blue-600" : "bg-gray-300"
            }`}
            role="switch"
            aria-checked={advanceMode}
          >
            <span
              className={`absolute left-1 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                advanceMode ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* ================= FILTER BAR ================= */}
        {advanceMode && (
          <FilterBar
            handleCategoryChange={handleres.handleCategoryChange}
            selectedItem={data.selectedCategory}
            data={data.categories}
          />
        )}

        {/* ================= ERROR ================= */}
        {errors.error && (
          <Toast theme="warning" title={errors.error} icon={Droplet} />
        )}

        {/* ================= SEARCH ================= */}
        {advanceMode && (
          <SearchBar
            disabled={Boolean(data.selectedCategory)}
            handleChange={handleres.handleChange}
            handleHadithSearch={handleres.handleHadithSearch}
            value={data?.searchValue}
          />
        )}

        {/* ================= CONTENT ================= */}
        {advanceMode ? (
          <Content
            onClick={handleres?.handleHadithClick}
            firstSearch={data.firstSearch}
            hadithLoading={loaderes.hadithLoading}
            hadithResult={data.hadithResult}
            networkError={errors.networkError}
            selectedLanguage={data.selectedLanguage}
          />
        ) : (
          <ContentNormal />
        )}
      </div>
    </div>
  );
}

export default Explore;
