function ResourcesItem({ url, dir = "rtl" }) {
  // Extract a readable label from the URL
  const getTitle = (link) => {
    try {
      const clean = new URL(link).hostname.replace("www.", "");
      return clean;
    } catch {
      return link;
    }
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      dir={dir}
      className="block max-w-3xl mx-auto px-4 sm:px-6 lg:px-0 mt-3"
    >
      <div
        className="
          flex items-center justify-between gap-3
          bg-white/60 backdrop-blur-sm
          border border-gray-100
          rounded-lg
          px-4 py-3
          shadow-sm
          transition-all duration-300
          hover:shadow-md hover:bg-white hover:-translate-y-0.5
        "
      >
        {/* Left icon */}
        <span className="text-indigo-500 text-lg">🔗</span>

        {/* Middle text */}
        <p
          className={`
            ${dir === "rtl" ? "font-sub" : "font-en"}
            text-gray-800
            text-sm sm:text-base md:text-lg
            font-medium
            truncate
            flex-1
          `}
        >
          {url}
        </p>

        {/* Right arrow */}
        <span className="text-gray-400 group-hover:text-indigo-500 transition-colors">
          →
        </span>
      </div>
    </a>
  );
}

export default ResourcesItem;
