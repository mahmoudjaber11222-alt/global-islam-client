import { useEffect } from "react";
import SelectInput from "../Input/SelectInput.jsx";
import SearchInput from "../Input/SearchInput.jsx";
import { IoSearchOutline } from "react-icons/io5";
import List from "./List";
import useFilter from "../../../hooks/useFilter.js";
import Card from "../Card/Card.jsx";
import useInput from "../../../hooks/useInput.js";
import Toast from "../Toast.jsx";
import { useTheme } from "../../../context/ThemeProvider.jsx";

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
  const { colors, isDark } = useTheme();
  const [value, handleChange] = useInput("");

  const filteredList = useFilter(
    data,
    value,
    filter,
    filter?.title,
    filter?.content
  );

  return (
    <section
      className="w-full"
      style={{ backgroundColor: colors.background, color: colors.primary }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6">
        {/* Search */}
        {canSearch && (
          <div
            className="sticky top-0 z-30 mb-6"
            style={{ backdropFilter: "blur(24px)" }}
          >
            <div
              className="rounded-2xl p-3 sm:p-4 shadow-sm"
              style={{
                backgroundColor: isDark
                  ? `${colors.surface}80`
                  : `${colors.surface}90`,
                border: `1px solid ${colors.border}`
              }}
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <SearchInput
                    value={value}
                    onChange={handleChange}
                    theme={isDark ? "dark" : "light"}
                    Icon={IoSearchOutline}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {filteredList?.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {filteredList.map((item, i) => (
              <Card
                onClick={onClick}
                key={item?.id || i}
                dir={dir}
                theme={isDark ? "dark" : "light"}
                footerData={item?.footerData}
                headerMeta={item?.headerMeta}
                headerData={item?.headerData}
                className="h-full hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  onClick={() => onClick(item)}
                  className="px-4 pb-4 text-sm sm:text-base leading-7 break-words"
                  style={{ color: colors.secondary }}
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
