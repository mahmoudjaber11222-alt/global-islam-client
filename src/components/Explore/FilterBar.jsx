import CategorySelector from "../../components/common/CategorySelector.jsx";
function FilterBar({ handleCategoryChange, selectedItem, data = [] }) {
  return (
    <div
      className="
        sticky top-0 z-20
        bg-white/5 backdrop-blur-2xl
        border border-white/10
        rounded-2xl
        shadow-lg
        p-2
      "
    >
      <CategorySelector
        data={data}
        selected={selectedItem}
        onChange={(key) => {
          handleCategoryChange(key);
        }}
      />
    </div>
  );
}

export default FilterBar;
