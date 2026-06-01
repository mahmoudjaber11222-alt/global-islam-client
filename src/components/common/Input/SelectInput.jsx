import { useEffect, useRef, useState } from "react";
const THEMES = {
  default: {
    base: "bg-white text-gray-800 border border-gray-300",
    dropdown: "bg-white border border-gray-200",
    option: "hover:bg-gray-100"
  },

  subtle: {
    base: "bg-gray-50 text-gray-800 border border-gray-200",
    dropdown: "bg-white border border-gray-200",
    option: "hover:bg-gray-100"
  },

  soft: {
    base: "bg-white text-gray-700 border border-gray-200",
    dropdown: "bg-white border border-gray-200",
    option: "hover:bg-gray-50"
  },

  outline: {
    base: "bg-transparent text-gray-800 border border-gray-300",
    dropdown: "bg-white border border-gray-200",
    option: "hover:bg-gray-100"
  },

  light: {
    base: "bg-gray-100 text-gray-800 border border-gray-200",
    dropdown: "bg-white border border-gray-200",
    option: "hover:bg-gray-200"
  },

  dark: {
    base: "bg-gray-900 text-gray-100 border border-gray-700",
    dropdown: "bg-gray-900 border border-gray-700",
    option: "hover:bg-gray-800"
  },

  minimal: {
    base: "bg-transparent text-gray-700 border border-gray-200",
    dropdown: "bg-white border border-gray-200",
    option: "hover:bg-gray-50"
  }
};
function SelectInput({
  data = [{ key: "", label: "" }],
  value = "",
  onChange,
  placeholder = "Select an option",
  theme = "default"
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const t = THEMES[theme] || THEMES.white;

  const selectedLabel =
    data.find((item) => item.key === value)?.label || placeholder;

  // close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="w-full">
      {/* Trigger */}
      <div
        onClick={() => setOpen((prev) => !prev)}
        className={`
          
          w-full px-3 py-2 text-sm rounded-lg border
          cursor-pointer select-none
          flex justify-between items-center
          transition-all duration-200
          ${t.base}
        `}
      >
        <span className={!value ? "text-gray-400" : ""}>{selectedLabel}</span>

        <span className="text-xs opacity-70">▾</span>
      </div>

      {/* Dropdown */}
      {open && (
        <div
          className="
      sm:w-50 w-80
        
      
          max-h-80 overflow-auto
            absolute z-100 mt-2
            rounded-lg border
            
            animate-in fade-in slide-in-from-top-2
            bg-white/90 dark:bg-gray-900/90
            backdrop-blur-xl
          "
        >
          {data.map((item) => (
            <div
              key={item.key}
              onClick={() => {
                onChange?.({ target: { value: item.key } });
                setOpen(false);
              }}
              className={`
              
                px-3 py-2 text-sm cursor-pointer
                transition-all duration-150
                ${t.option}
                ${
                  value === item.key
                    ? "font-semibold bg-black/5 dark:bg-white/10"
                    : ""
                }
              `}
            >
              {item.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SelectInput;
