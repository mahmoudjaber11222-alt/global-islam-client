function UnorderedList({ items, dir = "rtl" }) {
  return (
    <div dir={dir} className="px-4 sm:px-6 lg:px-0 mt-6">
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li
            key={index}
            className={`
              flex items-start gap-3
              bg-white/70 backdrop-blur-sm
              border border-gray-100
              rounded-xl
              px-4 py-3
              shadow-sm
              transition-all duration-300
              hover:shadow-md hover:bg-white
            `}
          >
            {/* Custom bullet */}
            <span
              className={`
                flex-shrink-0
                w-6 h-6
                flex items-center justify-center
                rounded-full
                bg-gradient-to-br from-green-500 to-emerald-600
                text-white text-sm font-bold
                mt-1
              `}
            >
              ✓
            </span>

            {/* Text */}
            <span
              className={`
                ${dir === "rtl" ? "font-sub" : "font-en"}
                text-gray-700
                text-[15px] sm:text-base md:text-lg
                leading-loose
              `}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UnorderedList;
