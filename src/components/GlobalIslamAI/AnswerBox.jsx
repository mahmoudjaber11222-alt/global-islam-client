import { useTheme } from "../../context/ThemeProvider";
function AnswerBox({ answer, dir }) {
  const { colors, isDark } = useTheme();

  return (
    <div dir={dir} className="w-full animate-in fade-in duration-300">
      <div
        className="relative w-full rounded-[28px] border shadow-sm overflow-hidden"
        style={{
          backgroundColor: colors.surface,
          borderColor: colors.border
        }}
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-between px-6 sm:px-8 py-5 border-b"
          style={{ borderColor: colors.surface2 }}
        >
          <div className="flex items-center gap-3">
            {/* subtle status */}
            <div className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: colors.success }}
              />

              <span
                className="text-sm font-medium tracking-tight"
                style={{ color: colors.primary }}
              >
                AI Answer
              </span>
            </div>
          </div>

          <span
            className="hidden sm:block text-xs tracking-tight"
            style={{ color: colors.quaternary }}
          >
            Generated response
          </span>
        </div>

        {/* CONTENT */}
        <div
          className="px-6 sm:px-8 py-7 overflow-y-auto max-h-[70vh]"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: `${colors.border} transparent`
          }}
        >
          {answer ? (
            <div
              className="text-[15px] sm:text-base leading-8 whitespace-pre-line"
              style={{
                color: colors.secondary,
                // Selection color
                "&::selection": {
                  backgroundColor: colors.accentMuted
                }
              }}
            >
              <style>{`
                .answer-text::selection {
                  background-color: ${colors.accentMuted};
                  color: ${colors.primary};
                }
              `}</style>
              <span className="answer-text">{answer}</span>
            </div>
          ) : (
            <div
              className="flex items-center justify-center py-16 text-sm italic"
              style={{ color: colors.quaternary }}
            >
              Ask a question to receive an AI-generated answer.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AnswerBox;
