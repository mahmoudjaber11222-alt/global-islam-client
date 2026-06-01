import {
  MoonStar,
  Landmark,
  Hash,
  ScrollText,
} from "lucide-react";

function Surah({
  children,
  name,
  englishName,
  englishNameTranslation,
  revelationType,
  number,
  numberOfAyahs,
}) {
  const isMeccan = revelationType === "Meccan";

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 px-4 py-8 flex justify-center">
      {/* Container */}
      <div
        className="
          w-full max-w-3xl overflow-hidden rounded-3xl
          border border-gray-200 bg-white shadow-sm
        "
      >
        {/* Header */}
        <div
          className="
            sticky top-0 z-20
            border-b border-gray-200
            bg-white/85 backdrop-blur-md
          "
        >
          {/* Accent Line */}
          <div
            className="
              h-[3px] w-full
              bg-gradient-to-r
              from-emerald-500 via-teal-500 to-cyan-500
            "
          />

          <div className="relative overflow-hidden px-6 py-6">
            {/* Soft Background Glow */}
            <div
              className="
                absolute inset-0
                bg-gradient-to-b
                from-emerald-50/70 to-transparent
                pointer-events-none
              "
            />

            {/* Huge Watermark Number */}
            <div
              className="
                absolute -left-2 top-0
                text-[90px] font-black
                text-gray-100
                select-none
              "
            >
              {number}
            </div>

            <div className="relative">
              {/* Arabic Name */}
              <h1
                dir="rtl"
                className="
                  text-center text-3xl font-bold
                  tracking-wide text-gray-900
                "
              >
                {name || "سورة"}
              </h1>

              {/* English Name */}
              {englishName && (
                <p
                  className="
                    mt-2 text-center text-sm
                    font-semibold uppercase tracking-[0.25em]
                    text-gray-500
                  "
                >
                  {englishName}
                </p>
              )}

              {/* Translation */}
              {englishNameTranslation && (
                <p
                  className="
                    mt-1 text-center text-sm
                    italic text-gray-400
                  "
                >
                  {englishNameTranslation}
                </p>
              )}

              {/* Metadata */}
              <div
                className="
                  mt-5 flex flex-wrap items-center
                  justify-center gap-2
                "
              >
                {/* Surah Number */}
                <div
                  title={`Surah ${number}`}
                  className="
                    flex items-center gap-1.5
                    rounded-full border border-gray-200
                    bg-gray-50 px-3 py-1.5
                    text-xs font-medium text-gray-600
                    transition-colors duration-200
                    hover:bg-gray-100
                  "
                >
                  <Hash size={14} />
                  <span>{number}</span>
                </div>

                {/* Ayah Count */}
                <div
                  title={`${numberOfAyahs} Ayahs`}
                  className="
                    flex items-center gap-1.5
                    rounded-full border border-gray-200
                    bg-gray-50 px-3 py-1.5
                    text-xs font-medium text-gray-600
                    transition-colors duration-200
                    hover:bg-gray-100
                  "
                >
                  <ScrollText size={14} />
                  <span>{numberOfAyahs}</span>
                </div>

                {/* Revelation Type */}
                <div
                  title={revelationType}
                  className={`
                    flex items-center gap-1.5
                    rounded-full border px-3 py-1.5
                    text-xs font-medium transition-colors duration-200
                    ${
                      isMeccan
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        : "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                    }
                  `}
                >
                  {isMeccan ? (
                    <MoonStar size={14} />
                  ) : (
                    <Landmark size={14} />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verses */}
        <div
          className="
            px-6 py-8
            space-y-10
            leading-[2.8]
          "
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default Surah;