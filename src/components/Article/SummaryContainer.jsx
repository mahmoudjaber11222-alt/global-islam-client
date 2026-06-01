function SummaryContainer({ children, title = "الخلاصة", dir = "rtl" }) {
  return (
    <section dir={dir} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-0 mt-10">
      <div
        className="
          relative
          bg-gradient-to-br from-indigo-50 via-white to-purple-50
          border border-indigo-100
          rounded-2xl
          p-5 sm:p-6 md:p-8
          shadow-sm
        "
      >
        {/* Accent bar */}
        <span
          className={`
            absolute top-0 h-full w-1.5
            bg-gradient-to-b from-indigo-500 to-purple-500
            rounded-full
            ${dir === "rtl" ? "right-0" : "left-0"}
          `}
        />

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
            ✓
          </div>

          <h3
            className={`
              ${dir === "rtl" ? "font-sub" : "font-en"}
              text-lg sm:text-xl md:text-2xl
              font-bold
              text-gray-900
            `}
          >
            {title}
          </h3>
        </div>

        {/* Content */}
        <div
          className={`
            ${dir === "rtl" ? "font-sub" : "font-en"}
            text-gray-700
            text-[15px] sm:text-base md:text-lg
            leading-loose
          `}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

export default SummaryContainer;
