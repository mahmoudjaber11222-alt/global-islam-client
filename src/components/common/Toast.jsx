import { useEffect, useState } from "react";

/**
 * @typedef {Object} ToastProps
 * @property {string} [msg]
 * Fallback message text (used if description is not provided).
 *
 * @property {React.ComponentType<{ size?: number, className?: string }>} [icon]
 * Optional icon component rendered on the left side.
 *
 * @property {string} [title]
 * Main title of the toast (bold, emphasized).
 *
 * @property {string} [description]
 * Detailed message shown below the title.
 *
 * @property {"white"|"dark"|"success"|"error"|"warning"} [theme]
 * Visual theme of the toast.
 *
 * @property {boolean} [preventScroll]
 * If true, disables page scrolling while the toast is visible
 * by setting `document.body.style.overflow = "hidden"`.
 *
 * Default: false
 *
 * ⚠️ Note:
 * This is NOT recommended for typical toast usage.
 * Toasts are designed to be non-blocking.
 * Use this only if the toast behaves like a modal/critical alert.
 *
 *
 * @property {boolean} [allowClose]
 * - choose weather Toast should persist, or can be closed .
 *
 * Default: true
 */

/**
 * Toast Component
 * @param {ToastProps} props
 */
function Toast({
  msg = "",
  icon: Icon = null,
  title = "",
  description = "",
  theme = "white", // "white" | "dark" | "success" | "error" | "warning"
  preventScroll = false,
  allowClose = true,
}) {
  const [visible, setVisible] = useState(true);

  const THEMES = {
    white: {
      container: "bg-white border border-gray-200 text-gray-800",
      title: "text-gray-900",
      description: "text-gray-500",
      close: "text-gray-400 hover:text-gray-600",
    },
    dark: {
      container: "bg-gray-900 border border-gray-800 text-gray-100",
      title: "text-white",
      description: "text-gray-400",
      close: "text-gray-500 hover:text-gray-300",
    },
    success: {
      container: "bg-green-50 border border-green-200 text-green-800",
      title: "text-green-900",
      description: "text-green-700",
      close: "text-green-500 hover:text-green-700",
    },
    error: {
      container: "bg-red-50 border border-red-200 text-red-800",
      title: "text-red-900",
      description: "text-red-700",
      close: "text-red-500 hover:text-red-700",
    },
    warning: {
      container: "bg-yellow-50 border border-yellow-200 text-yellow-800",
      title: "text-yellow-900",
      description: "text-yellow-700",
      close: "text-yellow-500 hover:text-yellow-700",
    },
  };

  const t = THEMES[theme];
  useEffect(() => {
    if (visible && preventScroll) {
      document.body.style.overflow = "hidden";
    }

    return () => (document.body.style.overflow = "");
  }, [visible, preventScroll]);
  if (!visible) return null;

  return (
    <div
      className={`
        relative w-full 
        rounded-2xl p-4 pr-10
        shadow-md
        flex gap-3 items-start
        animate-fadeIn
        ${t.container}
      `}
    >
      {/* Icon */}
      {Icon && (
        <div className="mt-1 shrink-0">
          <Icon size={18} />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col gap-1">
        {title && <p className={`text-sm font-semibold ${t.title}`}>{title}</p>}

        {(description || msg) && (
          <p className={`text-xs leading-relaxed ${t.description}`}>
            {description || msg}
          </p>
        )}
      </div>

      {/* Close Button */}
      {allowClose && (
        <button
          onClick={() => setVisible(false)}
          className={`
        absolute top-2 right-2
        text-sm
        transition-colors duration-200
        ${t.close}
        `}
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default Toast;
