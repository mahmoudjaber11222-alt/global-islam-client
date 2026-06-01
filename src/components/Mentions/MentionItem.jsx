import { useState } from "react";
import { GrPowerReset } from "react-icons/gr";
import { motion } from "framer-motion";

function MentionItem({ title, count = 1 }) {
  const [currentCount, setCurrentCount] = useState(0);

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

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      onClick={handleClick}
      className={`
        group
        relative
        overflow-hidden

        w-full

        rounded-3xl

        border

        px-5 sm:px-6
        py-5

        cursor-pointer

        backdrop-blur-xl

        transition-all duration-500 ease-out

        hover:-translate-y-1
        hover:shadow-[0_15px_50px_rgba(0,0,0,0.25)]

        ${
          isCompleted
            ? `
              bg-emerald-500/10
              border-emerald-400/20
              shadow-emerald-500/10
            `
            : `
              bg-white/5
              border-white/10
              hover:border-cyan-400/20
            `
        }
      `}
    >
      {/* glow */}
      <div
        className={`
          absolute inset-0 opacity-0 group-hover:opacity-100
          transition duration-700
          ${isCompleted ? "bg-emerald-500/10" : "bg-cyan-500/5"}
          blur-2xl
        `}
      />

      {/* shimmer */}
      <div
        className="
          absolute inset-0
          opacity-0 group-hover:opacity-100
          bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.08),transparent)]
          -translate-x-[150%] group-hover:translate-x-[150%]
          transition-all duration-1000
        "
      />

      {/* progress */}
      <div
        className="
          absolute bottom-0 left-0 h-[3px]
          bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500
          transition-all duration-500
        "
        style={{ width: `${progress}%` }}
      />

      {/* completed glow */}
      {isCompleted && (
        <div
          className="
            absolute top-4 right-4
            w-24 h-24
            bg-emerald-400/20
            blur-3xl
            rounded-full
          "
        />
      )}

      <div className="relative z-10 flex items-start justify-between gap-5">
        {/* TEXT SECTION (FIXED) */}
        <div className="flex-1 min-w-0">
          <p
            className={`
              text-[15px] sm:text-base
              leading-8
              font-medium

              transition-all duration-300

              ${isCompleted ? "text-emerald-100" : "text-white/90"}

              whitespace-normal
              break-words
            `}
          >
            {title}
          </p>

          {/* status */}
          <div className="mt-4 flex items-center gap-2">
            <div
              className={`
                h-2 w-2 rounded-full
                ${
                  isCompleted
                    ? "bg-emerald-400 shadow-[0_0_15px_rgba(74,222,128,.8)]"
                    : "bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,.8)]"
                }
              `}
            />

            <span
              className={`
                text-xs tracking-wide uppercase
                ${isCompleted ? "text-emerald-300" : "text-cyan-200/70"}
              `}
            >
              {isCompleted ? "Completed" : "In Progress"}
            </span>
          </div>
        </div>

        {/* COUNTER */}
        <div className="flex flex-col items-center gap-3">
          <motion.div
            whileTap={{ scale: 0.92 }}
            className={`
              relative w-16 h-16 rounded-2xl
              flex items-center justify-center
              border transition-all duration-500

              ${
                isCompleted
                  ? `
                    bg-emerald-400/20
                    border-emerald-300/30
                    shadow-[0_0_30px_rgba(74,222,128,.25)]
                  `
                  : `
                    bg-white/10
                    border-white/10
                    group-hover:border-cyan-400/30
                  `
              }
            `}
          >
            <div
              className={`
                absolute inset-0 rounded-2xl blur-xl
                ${isCompleted ? "bg-emerald-400/20" : "bg-cyan-400/10"}
              `}
            />

            <span
              className={`
                relative z-10 text-lg font-bold
                ${isCompleted ? "text-emerald-100" : "text-white"}
              `}
            >
              {currentCount}
            </span>
          </motion.div>

          <span className="text-xs text-white/50 tracking-wide">
            {currentCount} / {count}
          </span>

          <button
            onClick={handleReset}
            className="
              p-2.5 rounded-xl
              bg-white/5 border border-white/10
              text-white/50
              transition-all duration-300
              hover:bg-red-500/10
              hover:border-red-400/20
              hover:text-red-300
              hover:rotate-180
            "
          >
            <GrPowerReset className="text-sm transition-transform duration-500" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default MentionItem;
