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
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }
  return (
    <>
      <div className="w-full h-fit">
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
        className="min-h-screen bg-[#071019] text-white overflow-hidden"
        style={{
          fontFamily: "Charter, serif"
        }}
      >
        {/* GLOBAL BACKGROUND */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-blue-500/10 blur-[160px]" />

          <div className="absolute top-[40%] right-0 w-[600px] h-[600px] bg-cyan-400/10 blur-[160px]" />

          <div className="absolute bottom-0 left-1/3 w-[800px] h-[800px] bg-purple-500/10 blur-[180px]" />
        </div>

        {/* HERO */}

        <section
          dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
          className="relative overflow-hidden border-b border-white/10 min-h-[100vh] bg-[#071019]"
        >
          {/* CINEMATIC OVERLAY */}
          <div className="absolute inset-0 bg-[#02060d]/70" />

          {/* DEPTH GRADIENT */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#071019]/10 via-[#071019]/75 to-[#071019]" />

          {/* RADIAL VIGNETTE */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(7,16,25,0.2)_35%,rgba(7,16,25,0.75)_100%)]" />

          {/* TOP LIGHT */}
          <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] bg-cyan-400/10 blur-[220px]" />

          {/* SIDE LIGHT */}
          <div className="absolute top-1/3 -left-32 w-[500px] h-[500px] bg-blue-500/10 blur-[160px]" />

          {/* GLOW LINE */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              duration: 1.8,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="absolute top-0 left-1/2 origin-center -translate-x-1/2 w-[70%] h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent"
          />

          {/* NOISE */}
          <div
            className="
      absolute inset-0 opacity-[0.03]
      mix-blend-soft-light
      pointer-events-none
      bg-[url('https://grainy-gradients.vercel.app/noise.svg')]
    "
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
                className="
          inline-flex items-center gap-3
          px-7 py-3.5
          rounded-full
          border border-white/15
          bg-white/[0.06]
          backdrop-blur-2xl
          shadow-[0_0_40px_rgba(255,255,255,0.05)]
          mb-12
        "
              >
                <motion.div
                  animate={{
                    rotate: [0, 8, -8, 0],
                    scale: [1, 1.08, 1]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Sparkles className="w-5 h-5 text-cyan-300" />
                </motion.div>

                <span className="text-sm tracking-[0.32em] uppercase text-white/85 font-medium">
                  {data?.compareRelg?.headerTitle}
                </span>
              </motion.div>

              {/* TITLE */}
              <motion.h1
                custom={0.35}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="
          text-5xl
          sm:text-6xl
          md:text-8xl
          xl:text-[8rem]
          leading-[0.88]
          font-semibold
          tracking-[-0.06em]
          text-white
          drop-shadow-[0_10px_40px_rgba(0,0,0,0.6)]
        "
              >
                <motion.span
                  initial={{ opacity: 0, letterSpacing: "0.4em" }}
                  animate={{ opacity: 1, letterSpacing: "-0.06em" }}
                  transition={{
                    duration: 2,
                    delay: 0.45,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="block bg-gradient-to-b from-white via-white to-white/70 bg-clip-text text-transparent"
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
                className="
          mt-12
          max-w-4xl
          mx-auto
          text-lg
          sm:text-xl
          md:text-2xl
          text-white/72
          leading-[2]
          font-light
        "
              >
                <span>
                  {data?.compareRelg?.staticText?.hero?.subtitle.split("—")[0]}
                </span>

                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3, duration: 1 }}
                  className="text-cyan-200/80 mx-2"
                >
                  —
                </motion.span>

                <motion.span
                  initial={{
                    opacity: 0,
                    filter: "blur(8px)"
                  }}
                  animate={{
                    opacity: 1,
                    filter: "blur(0px)"
                  }}
                  transition={{
                    delay: 1.45,
                    duration: 1.4
                  }}
                  className="text-white font-normal"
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
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

                  <div className="absolute inset-0 blur-sm bg-gradient-to-r from-transparent via-cyan-200/80 to-transparent" />
                </motion.div>

                <motion.p
                  initial={{
                    opacity: 0,
                    y: 20
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  transition={{
                    delay: 1.9,
                    duration: 1
                  }}
                  className="mt-6 text-white/40 tracking-[0.38em] uppercase text-[11px] font-medium"
                >
                  {data?.compareRelg?.staticText?.hero?.scrollIndicator}
                </motion.p>

                {/* SCROLL DOT */}
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 30
                  }}
                  animate={{
                    opacity: 1,
                    y: 0
                  }}
                  transition={{
                    delay: 2.2,
                    duration: 1
                  }}
                  className="mt-6 w-6 h-10 rounded-full border border-white/20 flex justify-center pt-2"
                >
                  <motion.div
                    animate={{
                      y: [0, 12, 0],
                      opacity: [1, 0.5, 1]
                    }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-1.5 h-1.5 rounded-full bg-cyan-200"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* STORY SECTION */}
        <section
          dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
          className="relative border-b border-white/10 overflow-hidden"
        >
          {/* BACKGROUND */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[140px]" />

            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[140px]" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto px-6 py-32">
            {/* SECTION INTRO */}
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-cyan-400/20 bg-cyan-500/10 backdrop-blur-xl mb-8">
                <span className="text-cyan-200 tracking-[0.3em] uppercase text-xs">
                  {data?.compareRelg?.staticText?.storySection?.badge}
                </span>
              </div>

              <h2 className="text-5xl md:text-7xl leading-[1] font-semibold tracking-[-0.04em] text-white">
                {data?.compareRelg?.staticText?.storySection?.titleLine1}
                <br />

                {data?.compareRelg?.staticText?.storySection?.titleLine2}
              </h2>

              <p className="mt-8 max-w-3xl mx-auto text-xl text-white/60 leading-[2]">
                {data?.compareRelg?.staticText?.storySection?.intro}
              </p>
            </div>
            <img
              src={heroImage}
              alt={data?.compareRelg?.imageAlt?.hero}
              className="
            rounded-md
            my-6
      w-full h-full
      object-cover object-center
      
      
    "
            />
            {/* STORY CARD */}
            <div className="relative rounded-[42px] overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-2xl shadow-[0_0_80px_rgba(0,0,0,0.5)]">
              {/* GLOW */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.05] via-transparent to-purple-500/[0.05]" />

              {/* LEFT BORDER */}
              <div className="absolute left-0 top-0 bottom-0 w-[5px] bg-gradient-to-b from-cyan-300 via-blue-400 to-purple-400" />

              <div className="relative px-8 md:px-16 py-16 md:py-20">
                {/* QUOTE ICON */}
                <div className="absolute top-8 left-6 text-[160px] leading-none text-white/[0.03] font-bold select-none">
                  "
                </div>

                {/* STORY */}
                <div
                  dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                  className="relative z-10"
                >
                  <div
                    dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                    className="space-y-9 text-[20px] md:text-[26px] leading-[2.15] text-white/82 whitespace-pre-line font-light tracking-[0.01em]"
                  >
                    {data.compareRelg?.story}
                  </div>

                  {/* ENDING */}
                  <div className="mt-20 pt-12 border-t border-white/10">
                    <p className="text-3xl md:text-5xl leading-[1.5] font-semibold text-center text-white tracking-[-0.03em]">
                      {"“ " +
                        data?.compareRelg?.staticText?.storySection?.ending}
                      <br />
                      {data?.compareRelg?.staticText?.storySection?.ending2}
                    </p>

                    <div className="flex justify-center mt-10">
                      <div className="w-40 h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />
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
          className="relative z-10 max-w-7xl mx-auto px-5 py-24"
        >
          {/* CORE QUESTIONS */}
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center backdrop-blur-xl">
                <BookOpen className="w-7 h-7 text-cyan-300" />
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-white/40 mb-2">
                  {data?.compareRelg?.staticText?.coreQuestions?.sectionLabel}
                </p>

                <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em]">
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
                    className="group relative overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:border-cyan-400/20 hover:bg-white/[0.05]"
                  >
                    {/* CARD GLOW */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-r from-cyan-500/[0.04] via-transparent to-purple-500/[0.04]" />

                    {/* HEADER */}
                    <button
                      onClick={() =>
                        setOpenedQuestion(isOpen ? null : question.id)
                      }
                      className="relative z-10 w-full flex items-center justify-between p-8 md:p-10 text-left"
                    >
                      <div className="max-w-4xl">
                        <p className="text-xs uppercase tracking-[0.35em] text-cyan-300 mb-4">
                          {question.id}
                        </p>

                        <h3 className="text-3xl md:text-5xl leading-[1.15] font-semibold tracking-[-0.03em] text-white">
                          {question.title}
                        </h3>
                      </div>

                      <div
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
                        isOpen
                          ? "max-h-[15000px] opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="px-8 md:px-10 pb-10">
                        {/* INTRO */}
                        <div className="mb-14 border-l-2 border-cyan-400/30 pl-6">
                          <p className="text-[19px] md:text-[24px] leading-[2.1] text-white/78 whitespace-pre-line">
                            {question.intro}
                          </p>
                        </div>

                        {/* RELIGIONS */}
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                          {Object.entries(question.religions).map(
                            ([key, religion]) => (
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

                                    {religion.examples && (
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
                                        data?.compareRelg?.staticText
                                          ?.coreQuestions?.answerNatureTitle
                                      }
                                    </h5>

                                    <p className="text-white/78 text-[18px] leading-[2.05] whitespace-pre-line">
                                      {religion.answerNature}
                                    </p>
                                  </div>

                                  {/* CRITIQUE */}
                                  <div className="mb-10">
                                    <h5 className="text-xl font-semibold text-amber-300 mb-5 tracking-wide">
                                      {
                                        data?.compareRelg?.staticText
                                          ?.coreQuestions
                                          ?.philosophicalDiscussionTitle
                                      }
                                    </h5>

                                    <p className="text-white/78 text-[18px] leading-[2.05] whitespace-pre-line">
                                      {religion.objectiveCritique}
                                    </p>
                                  </div>

                                  {/* REFS */}
                                  <div>
                                    <h5 className="text-xl font-semibold text-emerald-300 mb-5 tracking-wide">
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
                                          className="block text-[15px] text-cyan-300/90 hover:text-cyan-200 break-all transition duration-300 hover:translate-x-1"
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
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-400/20 flex items-center justify-center backdrop-blur-xl">
                <Globe className="w-7 h-7 text-purple-300" />
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-white/40 mb-2">
                  {data?.compareRelg?.staticText?.futureResearch?.sectionLabel}
                </p>

                <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] text-white">
                  {data?.compareRelg?.staticText?.futureResearch?.title}
                </h2>
              </div>
            </div>

            {/* MAIN CARD */}
            <div className="relative overflow-hidden rounded-[42px] border border-white/10 bg-white/[0.04] backdrop-blur-2xl shadow-[0_0_100px_rgba(0,0,0,0.45)]">
              {/* BACKGROUND EFFECTS */}
              <div className="absolute inset-0">
                <div className="absolute -top-40 -left-32 w-[500px] h-[500px] bg-purple-500/15 blur-[140px] animate-pulse" />

                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[160px] animate-pulse" />

                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.05] via-transparent to-cyan-500/[0.05]" />
              </div>

              {/* CONTENT */}
              <div className="relative z-10 px-8 md:px-16 py-20">
                {/* LOADER */}
                <div className="flex justify-center mb-14">
                  <div className="relative w-36 h-36">
                    {/* OUTER RING */}
                    <div className="absolute inset-0 rounded-full border border-white/10" />

                    {/* SPINNING RING */}
                    <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-cyan-300 border-r-blue-400 animate-spin" />

                    {/* SECOND SPIN */}
                    <div className="absolute inset-4 rounded-full border-[2px] border-transparent border-b-purple-400 border-l-pink-300 animate-spin [animation-direction:reverse] [animation-duration:4s]" />

                    {/* INNER GLOW */}
                    <div className="absolute inset-8 rounded-full bg-gradient-to-br from-cyan-400/20 to-purple-500/20 blur-xl" />

                    {/* CENTER DOT */}
                    <div className="absolute inset-[42%] rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,0.8)]" />
                  </div>
                </div>

                {/* TITLE */}
                <div className="text-center">
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300 mb-5">
                    {data?.compareRelg?.staticText?.futureResearch?.loaderBadge}
                  </p>

                  <h3 className="text-5xl md:text-7xl leading-[1] font-semibold tracking-[-0.04em] text-white">
                    {
                      data?.compareRelg?.staticText?.futureResearch
                        ?.headingLine1
                    }
                    <br />
                    {
                      data?.compareRelg?.staticText?.futureResearch
                        ?.headingLine2
                    }
                  </h3>

                  <p className="mt-10 max-w-4xl mx-auto text-xl md:text-2xl leading-[2] text-white/70 font-light">
                    {data?.compareRelg?.staticText?.futureResearch?.description}
                  </p>
                </div>

                {/* FLOATING TOPICS */}
                <div className="mt-16 flex flex-wrap justify-center gap-4">
                  {data?.compareRelg?.staticText?.futureResearch?.topics.map(
                    (item, index) => (
                      <div
                        key={item}
                        className="group relative overflow-hidden px-5 py-3 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-xl hover:border-cyan-400/30 transition-all duration-500 hover:scale-105"
                        style={{
                          animationDelay: `${index * 120}ms`
                        }}
                      >
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-cyan-500/[0.08] to-purple-500/[0.08]" />

                        <span className="relative z-10 text-white/75 tracking-wide">
                          {item}
                        </span>
                      </div>
                    )
                  )}
                </div>

                {/* BOTTOM LINE */}
                <div className="mt-20 flex flex-col items-center">
                  <div className="w-48 h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent" />

                  <p className="mt-5 text-white/45 tracking-[0.25em] uppercase text-xs text-center">
                    {data?.compareRelg?.staticText?.futureResearch?.footer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <BaseFooter />
      </div>
    </>
  );
}
