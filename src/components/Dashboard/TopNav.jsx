/**
 * @typedef {Object} TopNavProps
 *

 * @property {string} userName
 * Name of the current user displayed in the top right section.
 *
 * @property {() => void} onLogout
 * Callback triggered when the logout button is clicked.
 *
 * @property {"light"|"dark"|"primary"|"glass"} [theme="light"]
 * Visual theme of the top navigation bar.
 * Controls background, text colors, and button styles.
 */

/**
 * TopNav Component
 *
 * A responsive dashboard top navigation bar that provides:
 * - User identity display
 * - Logout action
 *
 * Supports multiple UI themes for different dashboard styles:
 * light, dark, primary, glass.
 *
 * @param {TopNavProps} props
 *
 * @example
 * <TopNav
 *   userName="Mahmoud"
 *   onLogout={handleLogout}
 *   theme="dark"
 * />
 */
function TopNav({ userName = "Admin", onLogout, theme = "light" }) {
  const THEMES = {
    light: {
      container: "bg-white border-b border-gray-200 text-gray-900",
      muted: "text-gray-500",
      hover: "hover:bg-gray-100",
      avatar: "bg-gray-200 text-gray-600",
      button: "bg-red-50 text-red-600 hover:bg-red-100"
    },

    dark: {
      container: "bg-gray-900 border-b border-white/10 text-white",
      muted: "text-white/60",
      hover: "hover:bg-white/10",
      avatar: "bg-white/10 text-white",
      button: "bg-red-500/10 text-red-400 hover:bg-red-500/20"
    },

    primary: {
      container: "bg-blue-600 border-b border-blue-500 text-white",
      muted: "text-white/80",
      hover: "hover:bg-white/10",
      avatar: "bg-white/20 text-white",
      button: "bg-white/10 text-white hover:bg-white/20"
    },

    glass: {
      container:
        "bg-white/10 backdrop-blur-md border-b border-white/20 text-white",
      muted: "text-white/70",
      hover: "hover:bg-white/10",
      avatar: "bg-white/20 text-white",
      button: "bg-white/10 text-white hover:bg-white/20"
    }
  };

  const t = THEMES[theme];

  return (
    <header
      dir={"rtl"}
      className={`
        w-full h-14
        px-4 sm:px-6
        flex items-center justify-between
        shadow-sm
        ${t.container}
      `}
    >
      {/* 🔸 Right */}
      <div className="flex items-center gap-3">
        {/* User */}
        <div className="hidden sm:flex flex-col items-end leading-tight">
          <span className="text-sm font-medium">{userName}</span>
          <span className={`text-xs capitalize ${t.muted}`}>{userName}</span>
        </div>

        {/* Avatar */}
        <div
          className={`
            w-10 h-10 rounded-full
            flex items-center justify-center
            text-sm font-semibold
            ${t.avatar}
          `}
        >
          {userName?.[0]}
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          className={`
            px-3 py-2 text-sm rounded-xl
            transition
            ${t.button}
          `}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default TopNav;
