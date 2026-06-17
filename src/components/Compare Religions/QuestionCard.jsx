import { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Sparkles,
  BookOpen,
  Globe
} from "lucide-react";
import useLanguage from "../../hooks/useLanguage";
import { translateText } from "../../service/translation";
import Religions from "./Religions";

function QuestionCard({ question }) {
  const [openedQuestion, setOpenedQuestion] = useState("q1");
  const isOpen = openedQuestion === question.id;
  const { selectedLanguage } = useLanguage();
  const [translatedQuestion, setTranslatedQuestion] = useState({
    title: "",
    brief: ""
  });

  useEffect(() => {
    async function seTranslate() {
      try {
        const trTitle = await translateText(question?.title, {
          from: "en",
          to: selectedLanguage
        });
        const trBrief = await translateText(question?.brief, {
          from: "en",
          to: selectedLanguage
        });

        setTranslatedQuestion((p) => {
          return {
            ...p,
            title: trTitle,
            brief: trBrief
          };
        });
      } catch (err) {
        console.log(err);
      }
    }
    if (selectedLanguage !== "en") {
      seTranslate();
    }
  }, [selectedLanguage, question?.brief, question?.religions, question?.title]);
  return (
    <div
      dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
      key={question.id}
      className=" w-full overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.03]  transition-all duration-500 hover:border-cyan-400/20 hover:bg-white/[0.05]"
    >
      {/* CARD GLOW */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-r from-cyan-500/[0.04] via-transparent to-purple-500/[0.04]" />

      {/* HEADER */}
      <button
        onClick={() => setOpenedQuestion(isOpen ? null : question.id)}
        className="relative z-10 w-full flex items-center justify-between p-8 md:p-10 text-left"
      >
        <div
          dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
          className="max-w-4xl"
        >
          {/* <p
            dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
            className="text-xs uppercase tracking-[0.35em] text-cyan-300 mb-4"
          >
            {question.id}
          </p> */}

          <h3
            dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
            className="text-3xl md:text-5xl leading-[1.15] font-semibold tracking-[-0.03em] text-white"
          >
            {selectedLanguage === "en"
              ? question.title
              : translatedQuestion?.title}
          </h3>
        </div>

        <div
          dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
          className={`ml-6 transition duration-500 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <ChevronDown className="w-8 h-8 text-white/60" />
        </div>
      </button>

      {/* BODY */}
      <div
        className={`transition-all duration-700 overflow-hidden ${
          isOpen ? "max-h-[15000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-8 md:px-10 pb-10">
          {/* INTRO */}
          <div className="mb-14 border-l-2 border-cyan-400/30 pl-6">
            <p className="text-[19px] md:text-[24px] leading-[2.1] text-white/78 whitespace-pre-line">
              {selectedLanguage === "en"
                ? question.brief
                : translatedQuestion?.brief}
            </p>
          </div>

          {/* RELIGIONS */}

          <Religions question_id={question?.id} />
        </div>
      </div>
    </div>
  );
}

export default QuestionCard;
