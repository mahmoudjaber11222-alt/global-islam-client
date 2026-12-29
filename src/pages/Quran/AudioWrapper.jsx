import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, ChevronUp, Check } from "lucide-react";

import { useTheme } from "../../context/ThemeProvider";
export default function AudioWrapper({
  children,
  reciters = [],
  value,
  onChange
}) {
  const [open, setOpen] = useState(false);
  const [internalSelected, setInternalSelected] = useState(reciters[0]);
  const ref = useRef(null);
  const { colors, isDark } = useTheme();

  const selected = reciters.find(item => item.id === value) ?? internalSelected;

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (reciter) => {
    if (onChange) onChange(reciter);
    else setInternalSelected(reciter);
    setOpen(false);
  };

  return (
    <div className="flex items-center justify-between gap-4">
      {/* Reciter Dropdown */}
      <div className="relative" ref={ref}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen((p) => !p)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-200"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border,
            color: colors.primary
          }}
        >
          <User size={16} style={{ color: colors.tertiary }} />
          <span className="text-sm font-medium max-w-[120px] truncate">
            {selected?.name || "Select Reciter"}
          </span>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronUp size={14} style={{ color: colors.tertiary }} />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-full left-0 mb-2 w-64 rounded-2xl border overflow-hidden shadow-2xl max-h-72 overflow-y-auto"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
                boxShadow: isDark
                  ? "0 25px 50px -12px rgba(0,0,0,0.5)"
                  : "0 25px 50px -12px rgba(0,0,0,0.1)"
              }}
            >
              {reciters.map((r) => {
                const isSelected = (selected?.id || selected) === r.id;
                return (
                  <button
                    key={r.id}
                    onClick={() => handleSelect(r)}
                    className="w-full flex items-center justify-between px-4 py-3 text-left text-sm transition-all duration-150 border-b last:border-0"
                    style={{
                      color: isSelected ? colors.accent : colors.primary,
                      backgroundColor: isSelected
                        ? colors.accentMuted
                        : "transparent",
                      fontWeight: isSelected ? 600 : 400,
                      borderColor: colors.border
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected)
                        e.currentTarget.style.backgroundColor = isDark
                          ? colors.surface4
                          : colors.surface2;
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected)
                        e.currentTarget.style.backgroundColor = "transparent";
                    }}
                  >
                    <span>{r.name}</span>
                    {isSelected && (
                      <Check size={14} style={{ color: colors.accent }} />
                    )}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Player */}
      <div className="flex-1">{children}</div>
    </div>
  );
}
