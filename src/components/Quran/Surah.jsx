import { motion } from "framer-motion";
import { MoonStar, Landmark, Hash, ScrollText, BookOpen } from "lucide-react";
import { useTheme } from "../../context/ThemeProvider"; // adjust path as needed
import { useNavigate } from "react-router";
import { IoMdArrowRoundBack } from "react-icons/io";

function Surah({
  children,
  name,
  englishName,
  englishNameTranslation,
  revelationType,
  number,
  numberOfAyahs
}) {
  const { colors, isDark } = useTheme();
  const isMeccan = revelationType === "Meccan";

  // Dynamic styles based on theme
  const cardBg = colors.surface;
  const textColor = colors.primary;
  const mutedColor = colors.tertiary;
  const accentColor = colors.accent;
  const borderColor = colors.border;

  // Meccan/Medinan badge colors
  const meccanBg = isDark ? colors.surface3 : "#fef3c7";
  const meccanBorder = isDark ? colors.border3 : "#fde68a";
  const meccanText = isDark ? colors.accent : "#92400e";

  const medinanBg = isDark ? "#10202a" : "#dbeafe";
  const medinanBorder = isDark ? "#203040" : "#bfdbfe";
  const medinanText = isDark ? "#5a9fd4" : "#1e40af";

  const badgeBg = isMeccan ? meccanBg : medinanBg;
  const badgeBorder = isMeccan ? meccanBorder : medinanBorder;
  const badgeText = isMeccan ? meccanText : medinanText;
  const navigate = useNavigate();
  return (
    <div
      className="min-h-screen transition-colors duration-700"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-3xl mx-auto px-4 py-8">
        <button
          className="relative -top-3 cursor-pointer hover:opacity-55 transition-all"
          onClick={() => {
            navigate(-1);
          }}
        >
          <IoMdArrowRoundBack size={25} style={{ color: colors.accent }} />
        </button>
        {/* Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl border shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
          style={{
            backgroundColor: cardBg,
            borderColor: borderColor
          }}
        >
          {/* Accent gradient line */}
          <div
            className="h-[3px] w-full"
            style={{
              background: isDark
                ? "linear-gradient(to right, #7fb069, #5a8f4f, #4a6741)"
                : "linear-gradient(to right, #4a6741, #5a8f4f, #6b9f5f)"
            }}
          />

          <div className="relative px-8 py-10 overflow-hidden">
            {/* Soft background glow */}

            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: isDark
                  ? "linear-gradient(to bottom, rgba(127,176,105,0.08), transparent)"
                  : "linear-gradient(to bottom, rgba(74,103,65,0.06), transparent)"
              }}
            />

            {/* Watermark number */}
            <div
              className="absolute -left-2 -top-4 text-[150px] font-black select-none leading-none"
              style={{
                color: isDark
                  ? "rgba(127,176,105,0.05)"
                  : "rgba(74,103,65,0.04)"
              }}
            >
              {number}
            </div>

            <div className="relative text-center">
              {/* Arabic Name */}
              <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                dir="rtl"
                className="font-['Noto_Naskh_Arabic',serif] text-4xl font-bold tracking-wide"
                style={{ color: textColor }}
              >
                {name || "سورة"}
              </motion.h1>

              {/* English Name */}
              {englishName && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mt-3 text-sm font-semibold uppercase tracking-[0.3em]"
                  style={{ color: mutedColor }}
                >
                  {englishName}
                </motion.p>
              )}

              {/* Translation */}
              {englishNameTranslation && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.25 }}
                  className="mt-1 text-sm italic"
                  style={{ color: mutedColor }}
                >
                  {englishNameTranslation}
                </motion.p>
              )}

              {/* Metadata Pills */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
              >
                {/* Surah Number */}
                <div
                  className="flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 hover:opacity-80 cursor-default"
                  style={{
                    backgroundColor: colors.background,
                    borderColor: borderColor,
                    color: mutedColor
                  }}
                >
                  <Hash size={14} />
                  <span>Surah {number}</span>
                </div>

                {/* Ayah Count */}
                <div
                  className="flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 hover:opacity-80 cursor-default"
                  style={{
                    backgroundColor: colors.background,
                    borderColor: borderColor,
                    color: mutedColor
                  }}
                >
                  <ScrollText size={14} />
                  <span>{numberOfAyahs} Ayahs</span>
                </div>

                {/* Revelation Type */}
                <div
                  className="flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium"
                  style={{
                    backgroundColor: badgeBg,
                    borderColor: badgeBorder,
                    color: badgeText
                  }}
                >
                  {isMeccan ? <MoonStar size={14} /> : <Landmark size={14} />}
                  <span>{revelationType}</span>
                </div>

                {/* Juz indicator (placeholder) */}
                <div
                  className="flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 hover:opacity-80 cursor-default"
                  style={{
                    backgroundColor: colors.background,
                    borderColor: borderColor,
                    color: mutedColor
                  }}
                >
                  <BookOpen size={14} />
                  <span>Page {number}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
        {/* Bismillah (hide for Surah 9) */}
        {number !== 9 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="py-10 text-center"
          ></motion.div>
        )}
        {/* Verses Container */}
        <div className="space-y-4 pb-32">{children}</div>
      </div>
    </div>
  );
}

export default Surah;
