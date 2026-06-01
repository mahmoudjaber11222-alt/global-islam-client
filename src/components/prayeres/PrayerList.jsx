function PrayerList({
  prayers = [],

  className = "",

  nextPrayerKey = "fajr",
  timezone,
  methodName,
}) {
  return (
    <section
      className={`
        w-full rounded-3xl
        border border-green-100/40
        bg-gradient-to-b from-green-50/50 to-white
        dark:from-neutral-900 dark:to-neutral-950
        backdrop-blur-2xl
        shadow-sm shadow-green-100/10
        p-4 sm:p-6
        ${className}
      `}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          {(timezone || methodName) && (
            <div className="flex flex-wrap gap-2 mt-3"></div>
          )}
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {prayers.map((prayer, index) => {
          const isNext =
            prayer?.name?.toLowerCase() === nextPrayerKey?.toLowerCase();

          return (
            <div
              key={index}
              className={`
                group relative
                flex items-center justify-between
                rounded-2xl border
                px-4 py-3
                transition-all duration-300
                hover:shadow-sm hover:-translate-y-0.5

                ${
                  isNext
                    ? "border-green-800 bg-green-50/60 dark:bg-neutral-800/40"
                    : "border-slate-200/50 bg-white/70 dark:bg-neutral-900/40"
                }
              `}
            >
              {/* Left */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="min-w-0">
                  <h3
                    className={`
                       tracking-wide truncate
                      ${
                        isNext
                          ? "text-green-700 dark:text-green-200"
                          : "text-slate-700 dark:text-white"
                      }
                    `}
                  >
                    {prayer.label}
                  </h3>

                  <p className="text-xs font-light text-slate-400 mt-0.5 truncate">
                    {prayer?.value}
                  </p>
                </div>
              </div>

              {/* Time */}
              <div
                className={`
                  rounded-xl px-3 py-2
                  text-sm font-light
                  whitespace-nowrap
                  ${
                    isNext
                      ? "bg-green-400 text-white"
                      : "bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-300"
                  }
                `}
              >
                {prayer.time}
              </div>
            </div>
          );
        })}
        <div className="w-full flex flex-col items-center justify-center gap-3 mt-6">
          {(methodName || timezone) && (
            <div
              className="
        flex flex-wrap items-center justify-center
        gap-2 sm:gap-3
        px-4 py-2
        rounded-2xl
        bg-white/40 dark:bg-neutral-900/40
        backdrop-blur-xl
        border border-slate-200/40 dark:border-neutral-800/40
        shadow-sm
      "
            >
              {methodName && (
                <span
                  className="
            flex items-center gap-2
            text-xs sm:text-sm
            font-light
            px-3 py-1.5
            rounded-full
            bg-slate-100/70 dark:bg-neutral-800/60
            text-slate-700 dark:text-slate-200
          "
                >
                  📖 {methodName}
                </span>
              )}

              {timezone && (
                <span
                  className="
            flex items-center gap-2
            text-xs sm:text-sm
            font-light
            px-3 py-1.5
            rounded-full
            bg-amber-100/40 dark:bg-neutral-800/60
            text-amber-700 dark:text-amber-200
          "
                >
                  🌍 {timezone}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default PrayerList;
