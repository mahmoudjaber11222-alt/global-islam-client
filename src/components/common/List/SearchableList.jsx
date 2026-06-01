import { useEffect } from "react";
/**
 * SearchableList Component
 * ------------------------
 * A reusable searchable list container with theme support.
 *
 * Features:
 * - Sticky search bar
 * - Real-time filtering (via useFilter hook)
 * - Theme-based styling system
 * - Responsive layout
 * - Card-based rendering
 *
 * Props:
 * @param {string} theme - visual theme of the component
 * @param {Array} data - list of items to display
 */

import SelectInput from "../Input/SelectInput.jsx";
import SearchInput from "../Input/SearchInput.jsx";
import { IoSearchOutline } from "react-icons/io5";
import List from "./List";
import useFilter from "../../../hooks/useFilter.js";
import Card from "../Card/Card.jsx";
import useInput from "../../../hooks/useInput.js";
import Toast from "../Toast.jsx";

function SearchableList({
  onClick,
  canSearch,
  dir = "ltr",
  noResult = { msg: "", title: "" },
  theme = "light",
  data = [],
  content = "content",
  filter = {
    title: "title",
    content: "content",
    includeTitles: false,
    includeContent: true
  },
  children
}) {
  const [value, handleChange] = useInput("");

  const filteredList = useFilter(
    data,
    value,
    filter,
    filter?.title,
    filter?.content
  );

  /**
   * Theme System
   * ------------
   * Each theme controls:
   * - page background
   * - container styling
   * - borders
   * - accent color (optional)
   */
  const THEMES = {
    light: {
      page: "bg-white text-gray-900",
      surface: "bg-white border border-gray-200",
      border: "border-gray-200",
      text: "text-gray-900",
      mutedText: "text-gray-500",
      icon: "text-gray-400",
      focus: "focus-within:ring-gray-300 focus-within:border-gray-300"
    },

    dark: {
      page: "bg-gray-950 text-gray-100",
      surface: "bg-gray-900 border border-gray-700",
      border: "border-gray-700",
      text: "text-gray-100",
      mutedText: "text-gray-400",
      icon: "text-gray-500",
      focus: "focus-within:ring-gray-600 focus-within:border-gray-600"
    },

    soft: {
      page: "bg-gray-50 text-gray-900",
      surface: "bg-white/70 border border-gray-200",
      border: "border-gray-200",
      text: "text-gray-800",
      mutedText: "text-gray-500",
      icon: "text-gray-400",
      focus: "focus-within:ring-gray-300 focus-within:border-gray-300"
    },

    glass: {
      page: "bg-gradient-to-b from-gray-900 to-black text-white",
      surface: "bg-white/10 backdrop-blur-md border border-white/20",
      border: "border-white/20",
      text: "text-white",
      mutedText: "text-white/70",
      icon: "text-white/70",
      focus: "focus-within:ring-white/30 focus-within:border-white/40"
    },

    emerald: {
      page: "bg-emerald-50 text-emerald-900",
      surface: "bg-white border border-emerald-200",
      border: "border-emerald-200",
      text: "text-emerald-900",
      mutedText: "text-emerald-700",
      icon: "text-emerald-600",
      focus: "focus-within:ring-emerald-300 focus-within:border-emerald-300"
    },

    royal: {
      page: "bg-purple-50 text-purple-900",
      surface: "bg-white border border-purple-200",
      border: "border-purple-200",
      text: "text-purple-900",
      mutedText: "text-purple-700",
      icon: "text-purple-600",
      focus: "focus-within:ring-purple-300 focus-within:border-purple-300"
    },

    minimal: {
      page: "bg-white text-gray-900",
      surface: "bg-transparent border border-transparent",
      border: "border-transparent",
      text: "text-gray-900",
      mutedText: "text-gray-500",
      icon: "text-gray-400",
      focus: "focus-within:ring-0 focus-within:border-transparent"
    },

    midnight: {
      page: "bg-black text-gray-200",
      surface: "bg-gray-950 border border-gray-800",
      border: "border-gray-800",
      text: "text-gray-200",
      mutedText: "text-gray-500",
      icon: "text-gray-500",
      focus: "focus-within:ring-gray-700 focus-within:border-gray-700"
    },

    disabled: {
      page: "bg-transparent text-gray-400",
      surface: "bg-gray-200/40",
      border: "border-transparent",
      text: "text-gray-400",
      mutedText: "text-gray-300",
      icon: "text-gray-300",
      focus: "pointer-events-none"
    }
  };

  const t = THEMES[theme] || THEMES.white;

  return (
    <section className={`w-full ${t.page}`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
        {/* Search */}
        {canSearch && (
          <div
            className={`
            sticky top-0 z-30 mb-6
            ${theme !== "minimal" ? "backdrop-blur-xl" : ""}
          `}
          >
            <div
              className={`
              ${t.surface}
              rounded-2xl
              p-3 sm:p-4
              shadow-sm
            `}
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <SearchInput
                    value={value}
                    onChange={handleChange}
                    theme={theme}
                    Icon={IoSearchOutline}
                  />
                </div>

                {/* Optional future filters */}
                {/* 
              <div className="sm:w-56">
                <SelectInput />
              </div> 
              */}
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {filteredList?.length ? (
          <div
            className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-3
            gap-4 sm:gap-5
            "
          >
            {filteredList.map((item, i) => (
              <Card
                onClick={onClick}
                key={item?.id || i}
                dir={dir}
                item={item}
                theme={theme}
                footerData={item?.footerData}
                headerMeta={item?.headerMeta}
                headerData={item?.headerData}
                className="
                h-full
                hover:-translate-y-1
                transition-all duration-300
                "
              >
                <div
                  onClick={() => onClick(item)}
                  className="
                  px-4 pb-4
                  text-sm sm:text-base
                  leading-7
                  break-words
                "
                >
                  {item?.[content]}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="pt-10">
            <Toast
              theme="warning"
              msg={noResult?.msg}
              title={noResult?.title}
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default SearchableList;
