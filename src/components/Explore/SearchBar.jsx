import { Search, Sparkles } from "lucide-react";
import Button from "../common/Button";
import SearchInput from "../common/Input/SearchInput";
import useStaticText from "../../hooks/useStaticText";
import useLanguage from "../../hooks/useLanguage";
function SearchBar({
  disabled = false,
  value,
  handleChange,
  handleHadithSearch
}) {
  const { selectedLanguage } = useLanguage();
  const { translatedText } = useStaticText();
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200/70 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/70 backdrop-blur-2xl shadow-[0_10px_60px_-15px_rgba(0,0,0,0.15)] p-4 md:p-5">
      {/* background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.04] via-transparent to-cyan-500/[0.04] pointer-events-none" />

      {/* top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

      <div className="relative z-10">
        {/* heading */}
        <div
          dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
          className="mb-5 flex items-start gap-4"
        >
          <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 items-center justify-center shadow-lg shadow-emerald-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>

          <div>
            <h2 className="text-lg md:text-xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
              {translatedText?.explore?.searchBar?.title}
            </h2>

            <p className="mt-1 text-sm leading-7 text-zinc-500 dark:text-zinc-400">
              {translatedText?.explore?.searchBar?.subtitle}
            </p>
          </div>
        </div>

        {/* search row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-zinc-400">
              <Search className="w-5 h-5" />
            </div>

            <SearchInput
              placeholder={translatedText?.explore?.searchBar?.placeholder}
              disabled={disabled}
              value={value}
              onChange={handleChange}
              theme="glass"
            />
          </div>

          <Button onClick={handleHadithSearch} theme="success" size="lg">
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4" />
              {translatedText?.explore?.searchBar?.button}
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
