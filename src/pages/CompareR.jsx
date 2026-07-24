import { useEffect, useState } from "react";
import logo from "../assets/logo.svg";
import {
  ChevronDown,
  ChevronUp,
  Sparkles,
  BookOpen,
  Globe
} from "lucide-react";
import useStaticText from "../hooks/useStaticText";
import Navbar from "../components/Navbar";
import SelectInput from "../components/common/Input/SelectInput";
import useLanguage from "../hooks/useLanguage";
import useInput from "../hooks/useInput";
import { motion } from "framer-motion";
import BaseFooter from "./Footer";
import OtherQuestions from "../components/Compare Religions/OtherQuestions";
import { useTheme } from "../context/ThemeProvider";
const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24,
    filter: "blur(8px)"
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

export default function CompareR({ heroImage }) {
  const [openedQuestion, setOpenedQuestion] = useState("q1");
  const { translatedText: data } = useStaticText();
  const coreQuestions = Object.values(data?.compareRelg?.core || {});
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [value, handleChange] = useInput("");
  const { colors, isDark } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }

  // Cinematic dark theme colors (this page is always dark-themed visually)
  // But we adapt accent colors from the theme
  const accentCyan = isDark ? "#5a9fd4" : "#3a8fc4";
  const accentPurple = isDark ? "#8b7fd4" : "#7a6ec4";
  const accentAmber = isDark ? "#d4a853" : "#b8860b";
  const accentEmerald = isDark ? "#5a9a5a" : "#2e7d32";
  const glowCyan = isDark ? "rgba(90,159,212,0.10)" : "rgba(58,143,196,0.08)";
  const glowPurple = isDark
    ? "rgba(139,127,212,0.10)"
    : "rgba(122,110,196,0.08)";
  const glowBlue = isDark ? "rgba(90,159,212,0.10)" : "rgba(58,143,196,0.08)";

  return (
    <>
      <div className="w-full h-fit font-en">
        <Navbar
          logo={
            <img
              className="h-14 md:h-16 lg:h-15 w-auto object-contain transition-all duration-300 hover:scale-105"
              src={logo}
            />
          }
          languageSelector={
            <SelectInput
              data={languages.map((item) => {
                return { key: item.code, label: item.name };
              })}
              value={value}
              theme="subtle"
              onChange={handleLanguageChange}
              placeholder={selectedLanguage}
            />
          }
        />
      </div>
      <div
        dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
        className="min-h-screen overflow-hidden"
        style={{
          fontFamily: "Charter, serif",
          backgroundColor: colors.background,
          color: colors.primary
        }}
      >
        {/* GLOBAL BACKGROUND */}
        <div className="fixed inset-0 pointer-events-none">
          <div
            className="absolute top-0 left-0 w-[700px] h-[700px] blur-[160px]"
            style={{ backgroundColor: glowBlue }}
          />
          <div
            className="absolute top-[40%] right-0 w-[600px] h-[600px] blur-[160px]"
            style={{ backgroundColor: glowCyan }}
          />
          <div
            className="absolute bottom-0 left-1/3 w-[800px] h-[800px] blur-[180px]"
            style={{ backgroundColor: glowPurple }}
          />
        </div>

        {/* HERO */}
        <section
          dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
          className="relative overflow-hidden border-b min-h-[100vh]"
          style={{
            borderColor: `${colors.primary}15`,
            backgroundColor: colors.background
          }}
        >
          {/* CINEMATIC OVERLAY */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: `${colors.background}e6` }}
          />

          {/* DEPTH GRADIENT */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to bottom, ${colors.background}1a, ${colors.background}bf, ${colors.background})`
            }}
          />

          {/* RADIAL VIGNETTE */}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at center, transparent 0%, ${colors.background}33 35%, ${colors.background}bf 100%)`
            }}
          />

          {/* TOP LIGHT */}
          <div
            className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] blur-[220px]"
            style={{ backgroundColor: glowCyan }}
          />

          {/* SIDE LIGHT */}
          <div
            className="absolute top-1/3 -left-32 w-[500px] h-[500px] blur-[160px]"
            style={{ backgroundColor: glowBlue }}
          />

          {/* GLOW LINE */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-0 left-1/2 origin-center -translate-x-1/2 w-[70%] h-px"
            style={{
              background: `linear-gradient(to right, transparent, ${accentCyan}99, transparent)`
            }}
          />

          {/* NOISE */}
          <div
            className="absolute inset-0 opacity-[0.03] mix-blend-soft-light pointer-events-none"
            style={{
              backgroundImage:
                "url('https://grainy-gradients.vercel.app/noise.svg')"
            }}
          />

          {/* CONTENT */}
          <div className="relative z-10 flex items-center justify-center min-h-[100vh] px-6 py-28">
            <div className="max-w-6xl text-center">
              {/* BADGE */}
              <motion.div
                custom={0.1}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border backdrop-blur-2xl mb-12"
                style={{
                  backgroundColor: `${colors.surface}10`,
                  borderColor: `${colors.primary}15`,
                  boxShadow: `0 0 40px ${colors.primary}0d`
                }}
              >
                <motion.div
                  animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Sparkles className="w-5 h-5" style={{ color: accentCyan }} />
                </motion.div>

                <span
                  className="text-sm tracking-[0.32em] uppercase font-medium font-en"
                  style={{ color: `${colors.primary}d9` }}
                >
                  {data?.compareRelg?.headerTitle}
                </span>
              </motion.div>

              {/* TITLE */}
              <motion.h1
                custom={0.35}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="text-5xl sm:text-6xl md:text-8xl xl:text-[8rem] leading-[0.88] font-semibold tracking-[-0.06em] drop-shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
                style={{ color: colors.primary }}
              >
                <motion.span
                  initial={{ opacity: 0, letterSpacing: "0.4em" }}
                  animate={{ opacity: 1, letterSpacing: "-0.06em" }}
                  transition={{
                    duration: 2,
                    delay: 0.45,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="font-en block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: `linear-gradient(to bottom, ${colors.primary}, ${colors.primary}, ${colors.secondary})`
                  }}
                >
                  {data?.compareRelg?.mainTitle}
                </motion.span>
              </motion.h1>

              {/* SUBTITLE */}
              <motion.p
                custom={0.75}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="mt-12 max-w-4xl mx-auto text-lg sm:text-xl md:text-2xl leading-[2] font-light"
                style={{ color: `${colors.primary}b8` }}
              >
                <span className="font-en">
                  {data?.compareRelg?.staticText?.hero?.subtitle.split("—")[0]}
                </span>

                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3, duration: 1 }}
                  className="mx-2"
                  style={{ color: `${accentCyan}cc` }}
                >
                  —
                </motion.span>

                <motion.span
                  initial={{ opacity: 0, filter: "blur(8px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ delay: 1.45, duration: 1.4 }}
                  className="font-normal font-en"
                  style={{ color: colors.primary }}
                >
                  {data?.compareRelg?.staticText?.hero?.subtitleHighlight}
                </motion.span>
              </motion.p>

              {/* CTA */}
              <motion.div
                custom={1.1}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="mt-20 flex flex-col items-center"
              >
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 192, opacity: 1 }}
                  transition={{
                    delay: 1.5,
                    duration: 1.6,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="relative h-[1px] overflow-hidden"
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to right, transparent, ${accentCyan}, transparent)`
                    }}
                  />
                  <div
                    className="absolute inset-0 blur-sm"
                    style={{
                      background: `linear-gradient(to right, transparent, ${accentCyan}cc, transparent)`
                    }}
                  />
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.9, duration: 1 }}
                  className="mt-6 tracking-[0.38em] uppercase text-[11px] font-medium font-en"
                  style={{ color: `${colors.primary}66` }}
                >
                  {data?.compareRelg?.staticText?.hero?.scrollIndicator}
                </motion.p>

                {/* SCROLL DOT */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.2, duration: 1 }}
                  className="mt-6 w-6 h-10 rounded-full border flex justify-center pt-2"
                  style={{ borderColor: `${colors.primary}33` }}
                >
                  <motion.div
                    animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: accentCyan }}
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* STORY SECTION */}
        <section
          dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
          className="relative border-b overflow-hidden"
          style={{ borderColor: `${colors.primary}15` }}
        >
          {/* BACKGROUND */}
          <div className="absolute inset-0">
            <div
              className="absolute top-0 left-0 w-[500px] h-[500px] blur-[140px]"
              style={{ backgroundColor: glowBlue }}
            />
            <div
              className="absolute bottom-0 right-0 w-[500px] h-[500px] blur-[140px]"
              style={{ backgroundColor: glowPurple }}
            />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-6 py-32">
            {/* SECTION INTRO */}
            <div className="text-center mb-20">
              <div
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full border backdrop-blur-xl mb-8"
                style={{
                  backgroundColor: `${accentCyan}1a`,
                  borderColor: `${accentCyan}33`
                }}
              >
                <span
                  className="tracking-[0.3em] uppercase text-xs font-en"
                  style={{ color: `${accentCyan}cc` }}
                >
                  {data?.compareRelg?.staticText?.storySection?.badge}
                </span>
              </div>

              <h2
                className="text-5xl md:text-7xl leading-[1] font-semibold tracking-[-0.04em] font-en"
                style={{ color: colors.primary }}
              >
                {data?.compareRelg?.staticText?.storySection?.titleLine1}
                <br />
                {data?.compareRelg?.staticText?.storySection?.titleLine2}
              </h2>

              <p
                className="mt-8 max-w-3xl mx-auto text-xl leading-[2] font-en"
                style={{ color: `${colors.primary}99` }}
              >
                {data?.compareRelg?.staticText?.storySection?.intro}
              </p>
            </div>

            <img
              src={heroImage}
              alt={data?.compareRelg?.imageAlt?.hero}
              className="font-en rounded-md my-6 w-full h-full object-cover object-center"
            />

            {/* STORY CARD */}
            <div
              className="relative rounded-[42px] overflow-hidden border backdrop-blur-2xl"
              style={{
                borderColor: `${colors.primary}15`,
                backgroundColor: `${colors.surface}0a`,
                boxShadow: `0 0 80px ${colors.background}80`
              }}
            >
              {/* GLOW */}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to bottom right, ${glowBlue}, transparent, ${glowPurple})`
                }}
              />

              {/* LEFT BORDER */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[5px]"
                style={{
                  background: `linear-gradient(to bottom, ${accentCyan}, ${accentCyan}99, ${accentPurple})`
                }}
              />

              <div className="relative px-8 md:px-16 py-16 md:py-20">
                {/* QUOTE ICON */}
                <div
                  className="absolute top-8 left-6 text-[160px] leading-none font-bold select-none"
                  style={{ color: `${colors.primary}08` }}
                >
                  "
                </div>

                {/* STORY */}
                <div
                  dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                  className="relative z-10"
                >
                  <div
                    dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                    className="space-y-9 text-[20px] md:text-[26px] leading-[2.15] whitespace-pre-line font-light tracking-[0.01em]"
                    style={{ color: `${colors.primary}d1` }}
                  >
                    {data.compareRelg?.story}
                  </div>

                  {/* ENDING */}
                  <div
                    className="mt-20 pt-12"
                    style={{ borderTop: `1px solid ${colors.primary}15` }}
                  >
                    <p
                      className="font-en text-3xl md:text-5xl leading-[1.5] font-semibold text-center tracking-[-0.03em]"
                      style={{ color: colors.primary }}
                    >
                      {"\u201C " +
                        data?.compareRelg?.staticText?.storySection?.ending}
                      <br />
                      {data?.compareRelg?.staticText?.storySection?.ending2}
                    </p>

                    <div className="flex justify-center mt-10">
                      <div
                        className="w-40 h-[2px]"
                        style={{
                          background: `linear-gradient(to right, transparent, ${accentCyan}, transparent)`
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTENT */}
        <div
          dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
          className="relative z-10 max-w-400 mx-auto px-5 py-24"
        >
          {/* NOTE CARD */}
          <div
            dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
            className="relative my-8 overflow-hidden rounded-[2rem] border px-8 py-10 md:px-12 md:py-14"
            style={{
              borderColor: `${accentCyan}33`,
              background: `linear-gradient(to bottom right, ${colors.surface4}, ${colors.background}, ${colors.surface})`
            }}
          >
            <div
              className="absolute -top-10 -right-10 text-8xl opacity-10"
              style={{ color: colors.primary }}
            >
              ✦
            </div>
            <div
              className="absolute -bottom-10 -left-10 text-8xl opacity-10"
              style={{ color: colors.primary }}
            >
              ✦
            </div>

            <div className="flex items-start gap-5">
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-4xl"
                style={{ backgroundColor: `${accentCyan}26` }}
              >
                📜
              </div>

              <div
                className="text-xl md:text-3xl font-semibold leading-relaxed font-en"
                style={{ color: colors.secondary }}
              >
                {data?.compareRelg?.note}
              </div>

              <div
                className="hidden md:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-4xl"
                style={{ backgroundColor: `${accentAmber}26` }}
              >
                ✨
              </div>
            </div>
          </div>

          {/* CORE QUESTIONS */}
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-12">
              <div
                className="w-14 h-14 rounded-2xl border flex items-center justify-center backdrop-blur-xl"
                style={{
                  backgroundColor: `${accentCyan}1a`,
                  borderColor: `${accentCyan}33`
                }}
              >
                <BookOpen
                  className="w-7 h-7"
                  style={{ color: `${accentCyan}cc` }}
                />
              </div>

              <div>
                <p
                  className="text-sm uppercase tracking-[0.3em] mb-2 font-en"
                  style={{ color: `${colors.primary}66` }}
                >
                  {data?.compareRelg?.staticText?.coreQuestions?.sectionLabel}
                </p>

                <h2
                  className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] font-en"
                  style={{ color: colors.primary }}
                >
                  {data?.compareRelg?.staticText?.coreQuestions?.title}
                </h2>
              </div>
            </div>

            <div className="space-y-8">
              {coreQuestions.map((question) => {
                const isOpen = openedQuestion === question.id;

                return (
                  <div
                    key={question.id}
                    className="font-en group relative overflow-hidden rounded-[36px] border backdrop-blur-xl transition-all duration-500"
                    style={{
                      borderColor: `${colors.primary}15`,
                      backgroundColor: `${colors.surface}0c`
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = `${accentCyan}33`;
                      e.currentTarget.style.backgroundColor = `${colors.surface}0d`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = `${colors.primary}15`;
                      e.currentTarget.style.backgroundColor = `${colors.surface}0c`;
                    }}
                  >
                    {/* CARD GLOW */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700"
                      style={{
                        background: `linear-gradient(to right, ${glowCyan}, transparent, ${glowPurple})`
                      }}
                    />

                    {/* HEADER */}
                    <button
                      onClick={() =>
                        setOpenedQuestion(isOpen ? null : question.id)
                      }
                      className="relative z-10 w-full flex items-center justify-between p-8 md:p-10 text-left"
                    >
                      <div className="max-w-4xl">
                        <h3
                          className="font-en text-3xl md:text-5xl leading-[1.15] font-semibold tracking-[-0.03em]"
                          style={{ color: colors.primary }}
                        >
                          {question.title}
                        </h3>
                      </div>

                      <div
                        className={`ml-6 transition duration-500 ${isOpen ? "rotate-180" : ""}`}
                      >
                        <ChevronDown
                          className="w-8 h-8"
                          style={{ color: `${colors.primary}99` }}
                        />
                      </div>
                    </button>

                    {/* BODY */}
                    <div
                      className={`transition-all duration-700 overflow-hidden ${isOpen ? "max-h-[15000px] opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      <div className="px-8 md:px-10 pb-10">
                        {/* INTRO */}
                        <div
                          className="mb-14 pl-6"
                          style={{ borderLeft: `2px solid ${accentCyan}4d` }}
                        >
                          <p
                            className="font-en text-[19px] md:text-[24px] leading-[2.1] whitespace-pre-line"
                            style={{ color: `${colors.primary}c4` }}
                          >
                            {question.intro}
                          </p>
                        </div>

                        {/* RELIGIONS */}
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                          {Object.entries(question.religions).map(
                            ([key, religion]) => (
                              <div
                                key={key}
                                className="relative overflow-hidden rounded-[32px] border p-8 backdrop-blur-xl"
                                style={{
                                  borderColor: `${colors.primary}15`,
                                  background: `linear-gradient(to bottom, ${colors.surface}0d, ${colors.surface}05)`
                                }}
                              >
                                {/* INNER GLOW */}
                                <div
                                  className="absolute inset-0"
                                  style={{
                                    background: `linear-gradient(to bottom right, ${glowBlue}, transparent, ${glowPurple})`
                                  }}
                                />

                                <div className="relative z-10">
                                  {/* TITLE */}
                                  <div className="mb-7">
                                    <h4
                                      className="font-en text-3xl font-semibold tracking-[-0.02em] mb-4"
                                      style={{ color: colors.primary }}
                                    >
                                      {religion.title}
                                    </h4>

                                    {religion.examples && (
                                      <div className="flex flex-wrap gap-3">
                                        {religion.examples.map((example) => (
                                          <span
                                            key={example}
                                            className="font-en px-4 py-2 rounded-full text-sm tracking-wide"
                                            style={{
                                              backgroundColor: `${accentCyan}1a`,
                                              border: `1px solid ${accentCyan}33`,
                                              color: `${accentCyan}cc`
                                            }}
                                          >
                                            {example}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                  </div>

                                  {/* ANSWER */}
                                  <div className="mb-10">
                                    <h5
                                      className="font-en text-xl font-semibold mb-5 tracking-wide"
                                      style={{ color: `${accentCyan}cc` }}
                                    >
                                      {
                                        data?.compareRelg?.staticText
                                          ?.coreQuestions?.answerNatureTitle
                                      }
                                    </h5>

                                    <p
                                      className="font-en text-[18px] leading-[2.05] whitespace-pre-line"
                                      style={{ color: `${colors.primary}c4` }}
                                    >
                                      {religion.answerNature}
                                    </p>
                                  </div>

                                  {/* CRITIQUE */}
                                  <div className="mb-10">
                                    <h5
                                      className="font-en text-xl font-semibold mb-5 tracking-wide"
                                      style={{ color: `${accentAmber}cc` }}
                                    >
                                      {
                                        data?.compareRelg?.staticText
                                          ?.coreQuestions
                                          ?.philosophicalDiscussionTitle
                                      }
                                    </h5>

                                    <p
                                      className="font-en text-[18px] leading-[2.05] whitespace-pre-line"
                                      style={{ color: `${colors.primary}c4` }}
                                    >
                                      {religion.objectiveCritique}
                                    </p>
                                  </div>

                                  {/* REFS */}
                                  <div>
                                    <h5
                                      className="text-xl font-semibold mb-5 tracking-wide font-en"
                                      style={{ color: `${accentEmerald}cc` }}
                                    >
                                      {
                                        data?.compareRelg?.staticText
                                          ?.coreQuestions?.referencesTitle
                                      }
                                    </h5>

                                    <div className="space-y-3">
                                      {religion.refs?.map((ref) => (
                                        <a
                                          key={ref}
                                          href={ref}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="font-en block text-[15px] break-all transition duration-300 hover:translate-x-1"
                                          style={{ color: `${accentCyan}e6` }}
                                          onMouseEnter={(e) => {
                                            e.currentTarget.style.color =
                                              accentCyan;
                                          }}
                                          onMouseLeave={(e) => {
                                            e.currentTarget.style.color = `${accentCyan}e6`;
                                          }}
                                        >
                                          {ref}
                                        </a>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* OTHER QUESTIONS */}
          <div className="mt-32 relative">
            {/* SECTION HEADER */}
            <div className="flex items-center gap-4 mb-14">
              <div
                className="w-14 h-14 rounded-2xl border flex items-center justify-center backdrop-blur-xl"
                style={{
                  backgroundColor: `${accentPurple}1a`,
                  borderColor: `${accentPurple}33`
                }}
              >
                <Globe
                  className="w-7 h-7"
                  style={{ color: `${accentPurple}cc` }}
                />
              </div>

              <div>
                <p
                  className="text-sm uppercase tracking-[0.3em] mb-2 font-en"
                  style={{ color: `${colors.primary}66` }}
                >
                  {data?.compareRelg?.staticText?.futureResearch?.sectionLabel}
                </p>

                <h2
                  className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] font-en"
                  style={{ color: colors.primary }}
                >
                  {data?.compareRelg?.staticText?.futureResearch?.title}
                </h2>
              </div>
            </div>

            {/* MAIN CARD */}
            <OtherQuestions />
          </div>
        </div>
        <BaseFooter />
      </div>
    </>
  );
}
