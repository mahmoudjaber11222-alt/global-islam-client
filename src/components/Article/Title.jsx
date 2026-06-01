function Title({ dir = "rtl", title, subtitle }) {
  return (
    <div dir={dir} className="max-w-3xl mx-auto px-4 py-8 text-center">
      {/* Title */}
      <h1
        className={`
          ${dir === "rtl" ? "font-sub" : "font-en"}
          text-3xl sm:text-4xl md:text-5xl
          font-extrabold
          leading-tight
          tracking-tight
          bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600
          bg-clip-text text-transparent
          relative inline-block
        `}
      >
        {title}

        {/* Accent underline */}
        <span
          className={`
            absolute -bottom-2 h-1 w-16
            bg-gradient-to-r from-indigo-500 to-purple-500
            rounded-full
            ${dir === "rtl" ? "right-1/2 translate-x-1/2" : "left-1/2 -translate-x-1/2"}
          `}
        />
      </h1>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`
            mt-6
            text-gray-600
            text-sm sm:text-base md:text-lg
            leading-relaxed
            max-w-2xl mx-auto
            ${dir === "rtl" ? "font-sub" : "font-en"}
          `}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default Title;
