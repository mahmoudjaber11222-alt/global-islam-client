function Resources({ resources = [] }) {
  return (
    <div className="w-full animate-in fade-in duration-300">
      <div
        className="
          w-full max-w-3xl mx-auto

          rounded-[28px]
          border border-zinc-200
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

            px-6 sm:px-8
            py-5

            border-b border-zinc-100
          "
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />

            <h3
              className="
                text-sm
                font-semibold
                tracking-tight
                text-zinc-900
              "
            >
              Sources
            </h3>
          </div>

          <span
            className="
              text-xs
              text-zinc-400
              tracking-tight
            "
          >
            References
          </span>
        </div>

        {/* CONTENT */}
        <div className="px-3 sm:px-4 py-3">
          {resources?.length > 0 ? (
            <div
              className="
                divide-y divide-zinc-100
                max-h-[260px]
                overflow-y-auto
                pr-1
              "
            >
              {resources.map((item, index) => (
                <a
                  key={index}
                  href={item}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex
                    items-center
                    justify-between

                    px-3 sm:px-4
                    py-3

                    rounded-xl

                    transition-colors
                    duration-200

                    hover:bg-zinc-50
                  "
                >
                  {/* LEFT */}
                  <div className="min-w-0">
                    <p
                      className="
                        text-sm
                        text-zinc-700
                        truncate
                      "
                    >
                      {item}
                    </p>

                    <p
                      className="
                        text-xs
                        text-zinc-400
                        mt-0.5
                      "
                    >
                      External reference
                    </p>
                  </div>

                  {/* ICON */}
                  <span
                    className="
                      text-xs
                      text-zinc-400
                      ml-4
                      transition-transform
                      duration-200
                      group-hover:translate-x-0.5
                    "
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center">
              <p className="text-sm text-zinc-400">
                No sources available for this response
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Resources;
