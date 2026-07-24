import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeProvider";

function Toast({
  msg = "",
  icon: Icon = null,
  title = "",
  description = "",
  theme = "white",
  preventScroll = false,
  allowClose = true,
}) {
  const { colors, isDark } = useTheme();
  const [visible, setVisible] = useState(true);

  const getThemeStyles = () => {
    switch (theme) {
      case "dark":
        return {
          container: {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            color: colors.primary,
          },
          title: { color: colors.primary },
          description: { color: colors.tertiary },
          close: { color: colors.quaternary },
        };
      case "success":
        return {
          container: {
            backgroundColor: colors.surface5,
            borderColor: colors.border4,
            color: colors.successText,
          },
          title: { color: colors.success },
          description: { color: colors.successText },
          close: { color: colors.success },
        };
      case "error":
        return {
          container: {
            backgroundColor: colors.surface6,
            borderColor: colors.border5,
            color: colors.error,
          },
          title: { color: colors.error },
          description: { color: colors.error },
          close: { color: colors.error },
        };
      case "warning":
        return {
          container: {
            backgroundColor: colors.surface3,
            borderColor: colors.border3,
            color: colors.accent,
          },
          title: { color: colors.accent },
          description: { color: colors.secondary },
          close: { color: colors.accent },
        };
      default: // white
        return {
          container: {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            color: colors.primary,
          },
          title: { color: colors.primary },
          description: { color: colors.tertiary },
          close: { color: colors.quaternary },
        };
    }
  };

  const t = getThemeStyles();

  useEffect(() => {
    if (visible && preventScroll) {
      document.body.style.overflow = "hidden";
    }
    return () => (document.body.style.overflow = "");
  }, [visible, preventScroll]);

  if (!visible) return null;

  return (
    <div
      className="relative w-full rounded-2xl p-4 pr-10 shadow-md flex gap-3 items-start animate-fadeIn"
      style={{
        backgroundColor: t.container.backgroundColor,
        border: `1px solid ${t.container.borderColor}`,
        color: t.container.color,
      }}
    >
      {Icon && (
        <div className="mt-1 shrink-0">
          <Icon size={18} style={{ color: t.title.color }} />
        </div>
      )}

      <div className="flex flex-col gap-1">
        {title && (
          <p className="text-sm font-semibold" style={t.title}>
            {title}
          </p>
        )}
        {(description || msg) && (
          <p className="text-xs leading-relaxed" style={t.description}>
            {description || msg}
          </p>
        )}
      </div>

      {allowClose && (
        <button
          onClick={() => setVisible(false)}
          className="absolute top-2 right-2 text-sm transition-colors duration-200 hover:brightness-125"
          style={t.close}
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default Toast;
