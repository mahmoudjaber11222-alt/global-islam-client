import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { useTheme } from "../../../context/ThemeProvider";

function SelectInput({
  data = [{ key: "", label: "" }],
  value = "",
  onChange,
  placeholder = "Select an option",
  theme = "default"
}) {
  const { colors, isDark } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Theme-aware styles generated dynamically
  const t = useMemo(() => {
    const base = {
      base: {
        backgroundColor: colors.surface,
        color: colors.primary,
        border: `1px solid ${colors.border}`
      },
      dropdown: {
        backgroundColor: `${colors.surface}e6`,
        border: `1px solid ${colors.border}`,
        backdropFilter: "blur(12px)"
      },
      option: {
        hover: {
          backgroundColor: colors.surface2
        }
      },
      selected: {
        backgroundColor: isDark ? `${colors.primary}10` : `${colors.primary}08`
      },
      placeholder: {
        color: colors.tertiary
      },
      chevron: {
        color: colors.quaternary
      }
    };

    // Allow theme overrides while keeping base structure
    switch (theme) {
      case "subtle":
        return {
          ...base,
          base: { ...base.base, backgroundColor: colors.surface2 }
        };
      case "outline":
        return {
          ...base,
          base: { ...base.base, backgroundColor: "transparent" }
        };
      case "light":
        return {
          ...base,
          base: { ...base.base, backgroundColor: colors.surface2 },
          option: { hover: { backgroundColor: colors.surface3 } }
        };
      case "minimal":
        return {
          ...base,
          base: { ...base.base, backgroundColor: "transparent" }
        };
      case "default":
      case "soft":
      default:
        return base;
    }
  }, [colors, isDark, theme]);

  const selectedLabel = useMemo(
    () => data.find((item) => item.key === value)?.label || placeholder,
    [data, value, placeholder]
  );

  const handleToggle = useCallback(() => setOpen((prev) => !prev), []);

  const handleSelect = useCallback(
    (key) => {
      onChange?.({ target: { value: key } });
      setOpen(false);
    },
    [onChange]
  );

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  return (
    <div ref={ref} className="w-fullrelative">
      {/* Trigger */}
      <button
        type="button"
        onClick={handleToggle}
        className="w-full px-3 py-2 text-sm rounded-lg cursor-pointer select-none flex justify-between items-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1"
        style={{
          ...t.base,
          focusRing: colors.accent
        }}
        onFocus={(e) => {
          e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.accent}40`;
        }}
        onBlur={(e) => {
          e.currentTarget.style.boxShadow = "none";
        }}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span style={!value ? t.placeholder : undefined}>{selectedLabel}</span>
        <span
          className="text-xs transition-transform duration-200"
          style={{
            ...t.chevron,
            transform: open ? "rotate(180deg)" : "rotate(0deg)"
          }}
        >
          ▾
        </span>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="absolute z-50 mt-2 w-full max-h-80 overflow-auto rounded-lg animate-in fade-in slide-in-from-top-2"
          style={t.dropdown}
          role="listbox"
        >
          {data.map((item) => (
            <div
              key={item.key}
              role="option"
              aria-selected={value === item.key}
              onClick={() => handleSelect(item.key)}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  t.option.hover.backgroundColor;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  value === item.key
                    ? t.selected.backgroundColor
                    : "transparent";
              }}
              className="px-3 py-2 text-sm cursor-pointer transition-colors duration-150"
              style={{
                fontWeight: value === item.key ? "600" : "400",
                backgroundColor:
                  value === item.key
                    ? t.selected.backgroundColor
                    : "transparent",
                color: colors.primary
              }}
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
