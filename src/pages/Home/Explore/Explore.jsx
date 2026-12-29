import AdultAccess from "../../../components/AdultAccess";
import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Droplet, Sparkles, Filter } from "lucide-react";
import Toast from "../../../components/common/Toast";
import Content from "../../../components/Explore/Content";
import SearchBar from "../../../components/Explore/SearchBar";
import FilterBar from "../../../components/Explore/FilterBar";
import Header from "../../../components/Explore/Header";
import useExplore from "../../../hooks/useExplore";
import ContentNormal from "../../../components/Explore/ContentNormal";
import useStaticText from "../../../hooks/useStaticText";
import { useTheme } from "../../../context/ThemeProvider";

function Explore() {
  const { colors, isDark } = useTheme();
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

        {advanceMode ? <AdultAccess><AdvancedSearch /></AdultAccess> : <ContentNormal />}
      </div>
    </div>
  );
}

function AdvancedSearch() {
  const { data, handleres, errors, loaderes } = useExplore();
  return (
    <>
        {/* Filter Bar */}
          <FilterBar
            handleCategoryChange={handleres.handleCategoryChange}
            selectedItem={data.selectedCategory}
            data={data.categories}
          />

        {/* Error */}
        {errors.error && (
          <Toast theme="warning" title={errors.error} icon={Droplet} />
        )}

        {/* Search */}
          <SearchBar
            disabled={Boolean(data.selectedCategory) || loaderes.hadithLoading}
            handleChange={handleres.handleChange}
            handleHadithSearch={handleres.handleHadithSearch}
            value={data?.searchValue}
          />

        {/* Content */}
          <Content
            onClick={handleres?.handleHadithClick}
            firstSearch={data.firstSearch}
            hadithLoading={!data.next && loaderes.hadithLoading}
            hadithResult={data.hadithResult}
            networkError={!data.next && errors.networkError}
            selectedLanguage={data.selectedLanguage}
          />
          {data.next != null && (
            <div className="text-center py-3">
              {errors.networkError && <p role="alert">{errors.networkError}</p>}
              <button type="button" disabled={loaderes.hadithLoading}
                className="underline disabled:opacity-50" onClick={handleres.loadMore}>
                {loaderes.hadithLoading ? "…" : data.selectedLanguage === "ar" ? "عرض المزيد" : "Show more results"}
              </button>
            </div>
          )}
    </>
  );
}

export default Explore;
