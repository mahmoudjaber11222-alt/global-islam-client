import { useNavigate, useParams } from "react-router";
import Title from "../../components/Article/Title";
import ContentContainer from "../../components/Article/ContentContainer";
import Subtitle from "../../components/Article/Subtitle";
import Paragraph from "../../components/Article/Paragraph";
import UnorderedList from "../../components/Article/UnorderedList";
import StyledBackground from "../../components/StyledBackground";
import BgImage from "../../components/Article/BgImage";
import ResourcesBox from "../../components/Article/ResourcesBox";
import ResourcesItem from "../../components/Article/ResourcesItem";
import Loader from "../../components/common/Loader";
import useLanguage from "../../hooks/useLanguage";
import { useEffect, useState } from "react";
import { fetchHadith } from "../../service/hadith";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Languages,
  Lightbulb,
  Quote,
  ShieldCheck,
} from "lucide-react";
import useStaticText from "../../hooks/useStaticText";
function Hadith() {
  const { selectedLanguage } = useLanguage();
  const { id } = useParams();
  const [hadith, setHadith] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { translatedText } = useStaticText();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    async function seFetchHadith() {
      try {
        setLoading(true);
        const data = await fetchHadith(id, selectedLanguage);
        setHadith(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    seFetchHadith();
  }, [id, selectedLanguage]);
  const dir = selectedLanguage === "ar" ? "rtl" : "ltr";
  if (loading) return <Loader />;
  return (
    <div
      dir={dir}
      className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950"
    >
      <div dir={dir} className="max-w-6xl mx-auto px-4 py-10">
        {/* Header */}
        <div dir={dir} className="mb-8">
          <div dir={dir} className="flex justify-between items-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-4 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">
              <BookOpen className="w-4 h-4" />
              {translatedText?.hadith?.header.hadithLabel} #{hadith.id}{" "}
            </span>
            <button
              dir={dir}
              onClick={() => navigate(-1)}
              className="
              sticky inset-0
              cursor-pointer
    inline-flex items-center gap-2
    rounded-xl
    border border-zinc-200 dark:border-zinc-700
    bg-white dark:bg-zinc-900
    px-4 py-2.5
    text-sm font-medium
    text-zinc-700 dark:text-zinc-300
    shadow-sm
    transition-all duration-200
    hover:-translate-x-1
    hover:shadow-md
    hover:border-emerald-400
  "
            >
              <ChevronLeft className="w-4 h-4" />
              {translatedText?.hadith?.header.backButton}{" "}
            </button>
          </div>
          <h1
            dir={dir}
            className="
    mt-5
    text-2xl md:text-3xl
    font-semibold
    leading-relaxed
    tracking-tight
    text-zinc-900 dark:text-white
    max-w-4xl
  "
          >
            {hadith.title}
          </h1>

          <div dir={dir} className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 px-4 py-1 text-sm font-medium">
              {hadith.grade}
            </span>

            <span
              dir={dir}
              className="rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-4 py-1 text-sm"
            >
              {hadith.attribution}
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div dir={dir} className="grid lg:grid-cols-3 gap-6">
          {/* Left */}
          <div dir={dir} className="lg:col-span-2 space-y-6">
            {/* English Hadith */}
            <section
              dir={dir}
              className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur p-6 shadow-sm"
            >
              <div dir={dir} className="flex items-center gap-2 mb-5">
                <Quote className="w-5 h-5 text-emerald-600" />
                <div className="text-xl font-semibold dark:text-white">
                  <h2 className="text-xl font-semibold dark:text-white">
                    {translatedText?.hadith?.sections.hadithText}
                  </h2>
                </div>
              </div>

              <p
                dir={dir}
                className="text-lg leading-9 text-zinc-700 dark:text-zinc-300"
              >
                {hadith.hadeeth}
              </p>
            </section>

            {/* Arabic Hadith */}
            <section
              dir={dir}
              className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur p-6 shadow-sm"
            >
              <div dir={dir} className="flex items-center gap-2 mb-5">
                <Languages className="w-5 h-5 text-amber-600" />
                <h2 dir={dir} className="text-xl font-semibold dark:text-white">
                  {translatedText?.hadith?.sections.arabicText}
                </h2>
              </div>

              <p
                dir={dir}
                className="text-2xl leading-[3rem] text-right font-arabic text-zinc-800 dark:text-zinc-200"
              >
                {hadith.hadeeth_ar}
              </p>
            </section>

            {/* Explanation */}
            <section
              dir={dir}
              className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur p-6 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-5">
                <Lightbulb className="w-5 h-5 text-violet-600" />
                <h2 className="text-xl font-semibold dark:text-white">
                  {translatedText?.hadith?.sections.explanation}
                </h2>
              </div>

              <p
                dir={dir}
                className="leading-8 text-zinc-700 dark:text-zinc-300"
              >
                {hadith.explanation}
              </p>

              <div
                dir={dir}
                className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-6"
              >
                <p className="text-right text-lg leading-9 font-arabic text-zinc-800 dark:text-zinc-200">
                  {hadith.explanation_ar}
                </p>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div dir={dir} className="space-y-6">
            {/* Grade */}
            <section
              dir={dir}
              className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur p-6 shadow-sm"
            >
              <div dir={dir} className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />

                <h2 dir={dir} className="font-semibold dark:text-white">
                  {translatedText?.hadith?.sections.authentication}
                </h2>
              </div>

              <div dir={dir} className="space-y-3">
                <div
                  dir={dir}
                  className="rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 p-4"
                >
                  {/* <p className="text-sm text-zinc-500 dark:text-zinc-400">
                   
                  </p> */}

                  <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                    {hadith.grade}
                  </p>
                </div>

                <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 p-4">
                  <p className="font-semibold text-right text-emerald-700 dark:text-emerald-300">
                    {hadith.grade_ar}
                  </p>
                </div>
              </div>
            </section>

            {/* Lessons */}
            {hadith.hints?.length > 0 && (
              <section className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur p-6 shadow-sm">
                <h2 className="text-xl font-semibold mb-5 dark:text-white">
                  {translatedText?.hadith?.sections.lessons}
                </h2>

                <UnorderedList items={hadith?.hints} dir={dir} />
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hadith;
