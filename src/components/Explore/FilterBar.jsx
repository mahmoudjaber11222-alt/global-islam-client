import CategorySelector from "../../components/common/CategorySelector.jsx";
import { useTheme } from "../../context/ThemeProvider.jsx";

function FilterBar({ handleCategoryChange, selectedItem, data = [] }) {
  const { colors, isDark } = useTheme();

  return (
    <div
      className="sticky top-0 z-20 rounded-2xl p-2"
      style={{
        backgroundColor: isDark ? `${colors.surface}40` : `${colors.surface}80`,
        border: isDark ? `${colors.border}30` : `${colors.border}50`,
        backdropFilter: "blur(24px)",
        boxShadow: isDark
          ? `0 10px 40px ${colors.surface}30`
          : `0 10px 40px ${colors.quaternary}10`
      }}
    >
      <CategorySelector
        data={data}
        selected={selectedItem}
        onChange={(key) => handleCategoryChange(key)}
      />
    </div>
  );
}

export default FilterBar;
