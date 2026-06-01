// import { GLOBAL_FOOTER_TEXTS as T } from "../../translations/globalFooterTexts";
import useStaticText from "../hooks/useStaticText";
function Footer() {
  const { translatedText } = useStaticText();
  return (
    <footer className="border-t border-emerald-100/40 dark:border-emerald-900/30 bg-gradient-to-b from-white via-emerald-50/40 to-emerald-100/30 dark:from-zinc-950 dark:via-zinc-950 dark:to-emerald-950/20">
      <div className="mx-auto max-w-7xl px-4 py-5 text-center">
        <p className="text-sm leading-7 text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          {translatedText?.footer?.disclaimer}
        </p>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs ">
          <span className="h-px w-10 bg-emerald-200 dark:bg-emerald-800" />

          <span>{translatedText?.footer?.tagline}</span>

          <span className="w-10 bg-emerald-200 dark:bg-emerald-800" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
