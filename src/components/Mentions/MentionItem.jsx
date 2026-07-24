import { useState } from "react";
import { GrPowerReset } from "react-icons/gr";
import { motion } from "framer-motion";

import { useTheme } from "../../context/ThemeProvider";
function MentionItem({ title, count = 1 }) {
  const [currentCount, setCurrentCount] = useState(0);
  const { colors, isDark } = useTheme();

  const isCompleted = currentCount >= count;
  const progress = (currentCount / count) * 100;

  const handleClick = () => {
    if (!isCompleted) {
      setCurrentCount((prev) => prev + 1);
    }
  };

  function handleReset(e) {
    e.stopPropagation();
    setCurrentCount(0);
  }

  // Dynamic colors based on completion state
  const completedColors = {
    bg: isDark ? colors.successMuted : "rgba(46,125,50,0.10)",
    border: isDark ? `${colors.success}33` : "rgba(46,125,50,0.20)",
    text: isDark ? colors.successText : "#4a9a4e",
    glow: isDark ? `${colors.success}33` : "rgba(46,125,50,0.20)",
    shadow: isDark
      ? "0 0 30px rgba(90,154,90,0.25)"
      : "0 0 30px rgba(46,125,50,0.15)",
    dotShadow: isDark
      ? "0 0 15px rgba(90,154,90,0.8)"
      : "0 0 15px rgba(46,125,50,0.6)"
  };

  const inProgressColors = {
    bg: isDark ? `${colors.surface}80` : `${colors.surface}40`,
    border: isDark ? `${colors.primary}15` : `${colors.primary}10`,
    hoverBorder: isDark ? `${colors.accent}30` : `${colors.accent}25`,
    text: isDark ? colors.primary : colors.secondary,
    glow: isDark ? `${colors.accent}10` : `${colors.accent}08`,
    dotShadow: isDark
      ? `0 0 15px ${colors.accent}80`
      : `0 0 15px ${colors.accent}60`
  };

  const activeColors = isCompleted ? completedColors : inProgressColors;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      onClick={handleClick}
      className="group relative overflow-hidden w-full rounded-3xl border px-5 sm:px-6 py-5 cursor-pointer backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1"
      style={{
        backgroundColor: activeColors.bg,
        borderColor: activeColors.border,
        boxShadow: isCompleted
          ? `0 15px 50px ${isDark ? "rgba(90,154,90,0.15)" : "rgba(46,125,50,0.10)"}`
          : isDark
            ? "0 15px 50px rgba(0,0,0,0.25)"
            : "0 15px 50px rgba(0,0,0,0.08)"
      }}
      onMouseEnter={(e) => {
        if (!isCompleted)
          e.currentTarget.style.borderColor = inProgressColors.hoverBorder;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = activeColors.border;
      }}
    >
      {/* glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 blur-2xl"
        style={{ backgroundColor: activeColors.glow }}
      />

      {/* shimmer */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 -translate-x-[150%] group-hover:translate-x-[150%] transition-all duration-1000"
        style={{
          background: isDark
            ? "linear-gradient(110deg, transparent, rgba(245,245,247,0.06), transparent)"
            : "linear-gradient(110deg, transparent, rgba(12,12,18,0.04), transparent)"
        }}
      />

      {/* progress */}
      <div
        className="absolute bottom-0 left-0 h-[3px] transition-all duration-500"
        style={{
          width: `${progress}%`,
          background: isCompleted
            ? `linear-gradient(to right, ${colors.success}, ${colors.successText})`
            : `linear-gradient(to right, ${colors.accent}, ${colors.accent})`
        }}
      />

      {/* completed glow */}
      {isCompleted && (
        <div
          className="absolute top-4 right-4 w-24 h-24 blur-3xl rounded-full"
          style={{
            backgroundColor: isDark
              ? `${colors.success}33`
              : "rgba(46,125,50,0.15)"
          }}
        />
      )}

      <div className="relative z-10 flex items-start justify-between gap-5">
        {/* TEXT SECTION */}
        <div className="flex-1 min-w-0">
          <p
            className="text-[15px] sm:text-base leading-8 font-medium transition-all duration-300 whitespace-normal break-words"
            style={{
              color: isCompleted ? completedColors.text : activeColors.text
            }}
          >
            {title}
          </p>

          {/* status */}
          <div className="mt-4 flex items-center gap-2">
            <div
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: isCompleted ? colors.success : colors.accent,
                boxShadow: activeColors.dotShadow
              }}
            />

            <span
              className="text-xs tracking-wide uppercase"
              style={{
                color: isCompleted
                  ? completedColors.text
                  : isDark
                    ? `${colors.accent}99`
                    : `${colors.accent}cc`
              }}
            >
              {isCompleted ? "Completed" : "In Progress"}
            </span>
          </div>
        </div>

        {/* COUNTER */}
        <div className="flex flex-col items-center gap-3">
          <motion.div
            whileTap={{ scale: 0.92 }}
            className="relative w-16 h-16 rounded-2xl flex items-center justify-center border transition-all duration-500"
            style={{
              backgroundColor: isCompleted
                ? isDark
                  ? `${colors.success}33`
                  : "rgba(46,125,50,0.15)"
                : isDark
                  ? `${colors.surface}80`
                  : `${colors.surface}60`,
              borderColor: isCompleted
                ? isDark
                  ? `${colors.success}4d`
                  : "rgba(46,125,50,0.25)"
                : isDark
                  ? `${colors.primary}20`
                  : `${colors.primary}15`,
              boxShadow: isCompleted ? completedColors.shadow : "none"
            }}
          >
            <div
              className="absolute inset-0 rounded-2xl blur-xl"
              style={{
                backgroundColor: isCompleted
                  ? isDark
                    ? `${colors.success}33`
                    : "rgba(46,125,50,0.15)"
                  : isDark
                    ? `${colors.accent}10`
                    : `${colors.accent}08`
              }}
            />

            <span
              className="relative z-10 text-lg font-bold"
              style={{
                color: isCompleted ? completedColors.text : colors.primary
              }}
            >
              {currentCount}
            </span>
          </motion.div>

          <span
            className="text-xs tracking-wide"
            style={{ color: colors.quaternary }}
          >
            {currentCount} / {count}
          </span>

          <button
            onClick={handleReset}
            className="p-2.5 rounded-xl transition-all duration-300 hover:rotate-180"
            style={{
              backgroundColor: isDark
                ? `${colors.primary}10`
                : `${colors.primary}08`,
              borderColor: isDark
                ? `${colors.primary}15`
                : `${colors.primary}10`,
              color: colors.quaternary
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = isDark
                ? colors.errorMuted
                : "rgba(184,48,48,0.10)";
              e.currentTarget.style.borderColor = isDark
                ? `${colors.error}33`
                : "rgba(184,48,48,0.20)";
              e.currentTarget.style.color = isDark ? colors.error : "#b83030";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = isDark
                ? `${colors.primary}10`
                : `${colors.primary}08`;
              e.currentTarget.style.borderColor = isDark
                ? `${colors.primary}15`
                : `${colors.primary}10`;
              e.currentTarget.style.color = colors.quaternary;
            }}
          >
            <GrPowerReset className="text-sm transition-transform duration-500" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default MentionItem;
