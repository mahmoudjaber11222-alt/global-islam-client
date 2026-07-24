import { useState, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Droplet, Sparkles, Filter } from "lucide-react";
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
import Navbar from "../../../components/Navbar";
import useLanguage from "../../../hooks/useLanguage";
import useMention from "../../../hooks/useMention";
import ContentNormal from "../../../components/Explore/ContentNormal";
import useStaticText from "../../../hooks/useStaticText";
import { useTheme } from "../../../context/ThemeProvider";

function Explore() {
  const { colors, isDark } = useTheme();
  const { selectedLanguage } = useLanguage();
  const { data, handleres, errors, loaderes } = useExplore(selectedLanguage);
  const { translatedText } = useStaticText();
  const [searchParams, setSearchParams] = useSearchParams();

  const mode = searchParams.get("mode") || "normal";
  const advanceMode = mode === "advanced";

  const setMode = useCallback(
    (newMode) => {
      setSearchParams((prev) => {
        const params = new URLSearchParams(prev);
        params.set("mode", newMode);
        return params;
      });
    },
    [setSearchParams]
  );

  const toggleMode = useCallback(() => {
    setMode(advanceMode ? "normal" : "advanced");
  }, [advanceMode, setMode]);

  return (
    <div
      className="relative min-h-screen w-full overflow-hidden "
      style={{ backgroundColor: colors.background }}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-6">
        <Header />

        {/* Mode Switch */}
        <div
          className="flex items-center justify-between rounded-2xl px-4 py-3"
          style={{
            backgroundColor: isDark
              ? `${colors.surface}60`
              : `${colors.surface}80`,
            border: isDark ? `${colors.border}30` : `${colors.border}50`,
            backdropFilter: "blur(12px)",
            boxShadow: isDark
              ? `0 2px 10px ${colors.surface}20`
              : `0 2px 10px ${colors.quaternary}08`
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-xl"
              style={{
                backgroundColor: advanceMode
                  ? isDark
                    ? `${colors.accent}20`
                    : `${colors.accent}15`
                  : colors.surface2
              }}
            >
              {advanceMode ? (
                <Sparkles
                  className="w-4 h-4"
                  style={{ color: colors.accent }}
                />
              ) : (
                <Filter
                  className="w-4 h-4"
                  style={{ color: colors.tertiary }}
                />
              )}
            </div>
            <div>
              <p
                className="text-sm font-semibold"
                style={{ color: colors.primary }}
              >
                {advanceMode
                  ? translatedText?.switch?.title?.advanced
                  : translatedText?.switch?.title?.normal}
              </p>
              <p className="text-xs" style={{ color: colors.tertiary }}>
                {advanceMode
                  ? translatedText?.switch?.description?.advanced
                  : translatedText?.switch?.description?.normal}
              </p>
            </div>
          </div>

          {/* Toggle */}
          <button
            onClick={toggleMode}
            className="relative w-14 h-8 flex items-center rounded-full transition-colors duration-300"
            style={{
              backgroundColor: advanceMode ? colors.accent : colors.quaternary
            }}
            role="switch"
            aria-checked={advanceMode}
          >
            <span
              className="absolute left-1 w-6 h-6 rounded-full shadow-md transform transition-transform duration-300"
              style={{
                backgroundColor: colors.surface,
                transform: advanceMode ? "translateX(24px)" : "translateX(0)"
              }}
            />
          </button>
        </div>

        {/* Filter Bar */}
        {advanceMode && (
          <FilterBar
            handleCategoryChange={handleres.handleCategoryChange}
            selectedItem={data.selectedCategory}
            data={data.categories}
          />
        )}

        {/* Error */}
        {errors.error && (
          <Toast theme="warning" title={errors.error} icon={Droplet} />
        )}

        {/* Search */}
        {advanceMode && (
          <SearchBar
            disabled={Boolean(data.selectedCategory)}
            handleChange={handleres.handleChange}
            handleHadithSearch={handleres.handleHadithSearch}
            value={data?.searchValue}
          />
        )}

        {/* Content */}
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
