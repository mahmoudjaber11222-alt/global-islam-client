import { ArrowRight, LoaderCircle, Search, X } from "lucide-react";
import { useRef } from "react";
import useStaticText from "../../hooks/useStaticText";

export default function SearchBar({ busy, value, setValue, onSearch, language, error }) {
  const field = useRef(null);
  const { translatedText } = useStaticText();
  const copy = translatedText.explore.searchBar;
  const placeholder = language === "ar" ? "مثلاً، بر الوالدين" :
    language === "en" ? "Kindness to parents" : copy.placeholder;

  return (
    <form className="hs-form" role="search" onSubmit={event => { event.preventDefault(); onSearch(); }}>
      <div className="hs-field">
        <Search size={20} />
        <input ref={field} value={value} type="text" maxLength={2500} enterKeyHint="search"
          placeholder={placeholder} aria-label={copy.title} aria-invalid={!!error}
          aria-describedby={error ? "hs-error" : undefined}
          onChange={event => setValue(event.target.value)} />
        {value && <button type="button" className="hs-clear" aria-label={language === "ar" ? "مسح البحث" : "Clear search"}
          onClick={() => { setValue(""); field.current?.focus(); }}><X size={17} /></button>}
      </div>
      <button type="submit" className="hs-submit" disabled={busy}>
        {copy.button}
        {busy ? <LoaderCircle className="hs-spin" size={19} /> : <ArrowRight className="hs-arrow" size={19} />}
      </button>
    </form>
  );
}
