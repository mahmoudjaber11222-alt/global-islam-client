function AnswerBox({ answer, dir }) {
  return (
    <div
      dir={dir}
      className="
        w-full
        animate-in
        fade-in
        duration-300
      "
    >
      <div
        className="
          relative
          w-full

          rounded-[28px]

          border
          border-zinc-200

          bg-white

          shadow-sm

          overflow-hidden
        "
      >
        {/* HEADER */}
        <div
          className="
            flex
            items-center
            justify-between

            px-6
            sm:px-8
            py-5

            border-b
            border-zinc-100
          "
        >
          <div className="flex items-center gap-3">
            {/* subtle status */}
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />

              <span
                className="
                  text-sm
                  font-medium
                  tracking-tight
                  text-zinc-800
                "
              >
                AI Answer
              </span>
            </div>
          </div>

          <span
            className="
              hidden sm:block
              text-xs
              text-zinc-400
              tracking-tight
            "
          >
            Generated response
          </span>
        </div>

        {/* CONTENT */}
        <div
          className="
            px-6
            sm:px-8
            py-7

            overflow-y-auto

            max-h-[70vh]

            scrollbar-thin
            scrollbar-thumb-zinc-200
            scrollbar-track-transparent
          "
        >
          {answer ? (
            <div
              className="
                text-[15px]
                sm:text-base

                leading-8

                text-zinc-700

                whitespace-pre-line

                selection:bg-zinc-200
              "
            >
              {answer}
            </div>
          ) : (
            <div
              className="
                flex
                items-center
                justify-center

                py-16

                text-sm
                italic
                text-zinc-400
              "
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
