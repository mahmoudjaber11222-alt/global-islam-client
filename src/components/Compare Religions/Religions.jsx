import useApiList from "../../hooks/useApiList";
import Retry from "../../components/common/Retry";
import { useEffect, useState } from "react";
import useLanguage from "../../hooks/useLanguage";
import useStaticText from "../../hooks/useStaticText";
import Loader from "../common/Loader";
import { translateText } from "../../service/translation";

function Religions({ question_id }) {
  const { rows: religions, error, loading, retry } = useApiList(
    "/compare/question/" + encodeURIComponent(question_id) + "/answers"
  );
  const [trReligions, setTrReligions] = useState(null);
  const { selectedLanguage } = useLanguage();
  const { translatedText: data } = useStaticText();
  useEffect(() => {
    if (selectedLanguage === "en") return;
    let active = true;
    const translate = text => translateText(text, { from: "en", to: selectedLanguage });
    Promise.all(religions.map(async item => {
      const [answer, title, discussion] = await Promise.all(
        [item.answer, item.title, item.discussion].map(translate)
      );
      return { ...item, answer, title, discussion };
    })).then(rows => { if (active) setTrReligions({ rows, source: religions, language: selectedLanguage }); });
    return () => { active = false; };
  }, [selectedLanguage, religions]);
  if (error) return <Retry message={error} onClick={retry} />;
  const translated = trReligions?.source === religions && trReligions.language === selectedLanguage;
  const answers = selectedLanguage === "en" ? religions : translated && trReligions.rows;
  if (loading || !answers) return <Loader />;
  if (!religions.length) return <p className="p-4">{selectedLanguage === "ar" ? "لا توجد إجابات بعد." : "No answers yet."}</p>;

  return (
    <>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {answers.map((religion, key) => (
            <div
              key={key}
              className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] p-8 backdrop-blur-xl"
            >
              {/* INNER GLOW */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.03] via-transparent to-purple-500/[0.03]" />

              <div className="relative z-10">
                {/* TITLE */}
                <div className="mb-7">
                  <h4 className="text-3xl font-semibold tracking-[-0.02em] mb-4">
                    {religion.title}
                  </h4>

                  {Array.isArray(religion.examples) && (
                    <div className="flex flex-wrap gap-3">
                      {religion.examples.map((example) => (
                        <span
                          key={example}
                          className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/20 text-cyan-200 text-sm tracking-wide"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* ANSWER */}
                <div className="mb-10">
                  <h5 className="text-xl font-semibold text-cyan-300 mb-5 tracking-wide">
                    {
                      data?.compareRelg?.staticText?.coreQuestions
                        ?.answerNatureTitle
                    }
                  </h5>

                  <p className="text-white/78 text-[18px] leading-[2.05] whitespace-pre-line">
                    {religion.answer}
                  </p>
                </div>

                {/* CRITIQUE */}
                <div className="mb-10">
                  <h5 className="text-xl font-semibold text-amber-300 mb-5 tracking-wide">
                    {
                      data?.compareRelg?.staticText?.coreQuestions
                        ?.philosophicalDiscussionTitle
                    }
                  </h5>

                  <p className="text-white/78 text-[18px] leading-[2.05] whitespace-pre-line">
                    {religion.discussion}
                  </p>
                </div>

                {/* REFS */}
                <div>
                  <h5 className="text-xl font-semibold text-emerald-300 mb-5 tracking-wide">
                    {
                      data?.compareRelg?.staticText?.coreQuestions
                        ?.referencesTitle
                    }
                  </h5>

                  <div className="space-y-3">
                    {Array.isArray(religion.refs) && religion.refs.filter(ref => /^https?:\/\//i.test(ref)).map((ref) => (
                      <a
                        key={ref}
                        href={ref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-[15px] text-cyan-300/90 hover:text-cyan-200 break-all transition duration-300 hover:translate-x-1"
                      >
                        {ref}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
    </>
  );
}

export default Religions;
