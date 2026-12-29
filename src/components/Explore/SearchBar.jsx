import { Search, Sparkles } from "lucide-react";
import Button from "../common/Button";
import SearchInput from "../common/Input/SearchInput";
import useStaticText from "../../hooks/useStaticText";
import useLanguage from "../../hooks/useLanguage";
import { useTheme } from "../../context/ThemeProvider";

function SearchBar({
  disabled = false,
  value,
  handleChange,
  handleHadithSearch
}) {
  const { selectedLanguage } = useLanguage();
  const { translatedText } = useStaticText();
  const { colors, isDark } = useTheme();
  const isRTL = selectedLanguage === "ar";

  return (
    <div
      className="relative overflow-hidden rounded-[2rem] p-4 md:p-5"
      style={{
        backgroundColor: isDark ? `${colors.surface}70` : `${colors.surface}80`,
        border: isDark ? `${colors.border}40` : `${colors.border}60`,
        backdropFilter: "blur(24px)",
        boxShadow: isDark
          ? `0 10px 60px -15px ${colors.surface}40`
          : `0 10px 60px -15px ${colors.quaternary}15`
      }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${colors.success}08, transparent, ${colors.accent}08)`
        }}
      />

      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${colors.accent}60, transparent)`
        }}
      />

      <div className="relative z-10">
        {/* Heading */}
        <div
          dir={isRTL ? "rtl" : "ltr"}
          className="mb-5 flex items-start gap-4"
        >
          <div
            className="hidden sm:flex w-12 h-12 rounded-2xl items-center justify-center shadow-lg"
            style={{
              background: `linear-gradient(135deg, ${colors.success}, ${colors.accent})`,
              boxShadow: `0 8px 25px ${colors.success}30`
            }}
          >
            <Sparkles className="w-5 h-5" style={{ color: colors.surface }} />
          </div>

          <div>
            <h2
              className="text-lg md:text-xl font-semibold tracking-tight"
              style={{ color: colors.primary }}
            >
              {translatedText?.explore?.searchBar?.title}
            </h2>
            <p
              className="mt-1 text-sm leading-7"
              style={{ color: colors.tertiary }}
            >
              {translatedText?.explore?.searchBar?.subtitle}
            </p>
          </div>
        </div>

        {/* Search row */}
        <form className="flex flex-col sm:flex-row gap-3" onSubmit={event => { event.preventDefault(); handleHadithSearch(); }}>
          <div className="relative flex-1">
            <div
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10"
              style={{ color: colors.quaternary }}
            >
              <Search className="w-5 h-5" />
            </div>

            <SearchInput
              placeholder={translatedText?.explore?.searchBar?.placeholder}
              disabled={disabled}
              value={value}
              onChange={handleChange}
              theme={isDark ? "dark" : "light"}
            />
          </div>

          <Button theme="accent" size="lg">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              {translatedText?.explore?.searchBar?.button}
            </div>
          </Button>
        </form>
      </div>
    </div>
  );
}

export default SearchBar;
