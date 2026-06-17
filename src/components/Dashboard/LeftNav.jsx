import List from "./List";
import Button from "../common/Button";
import { useState } from "react";
import { Link, Navigate } from "react-router";
import { NavLink } from "react-router";
/**
 * @typedef {Object} LeftNavProps
 *
 * @property {"primary"|"white"|"dark"|"outline"|"ghost"|"custom"} [btnTheme="outline"]
 * Theme passed to all navigation buttons.
 *
 * This relies on the Button component THEMES:
 * - primary → blue filled action style
 * - white → light surface button
 * - dark → dark filled button
 * - outline → bordered neutral button (default for nav)
 * - ghost → minimal text-only hover button
 * - custom → allows passing customClass via Button implementation
 *
 * @property {string} [title="Dashboard"]
 * Sidebar header title displayed at the top of navigation.
 *
 * @property {Array<{label: string, onClick: () => void}>} [items]
 * Navigation items rendered as a vertical list of buttons.
 *
 * Each item:
 * - label → button text
 * - onClick → handler executed on click
 */

/**
 * LeftNav Component
 *
 * A responsive sidebar navigation component used in dashboards.
 *
 * Features:
 * - Mobile drawer (toggle open/close)
 * - Desktop persistent sidebar
 * - Scrollable navigation list
 * - Themed buttons (via Button component)
 * - Overlay click-to-close behavior on mobile
 *
 * @param {LeftNavProps} props
 *
 * @example
 * <LeftNav
 *   title="Admin Panel"
 *   btnTheme="outline"
 *   items={[
 *     { label: "Home", onClick: () => navigate("/") },
 *     { label: "Users", onClick: () => navigate("/users") }
 *   ]}
 * />
 */
function LeftNav({
  btnTheme = "outline",
  title = "Dashboard",
  items = [],
  quickAction = ""
}) {
  const [open, setOpen] = useState(false);
  function handleLinkClick() {
    setOpen(false);
  }
  return (
    <div className="h-full w-full ">
      <button
        onClick={() => setOpen(true)}
        className="
          md:hidden fixed top-4 left-4 z-50
          w-10 h-10
          flex items-center justify-center
          bg-white border border-gray-200
          rounded-xl shadow-sm
          
        "
      >
        ☰
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        />
      )}

      <aside
        className={`
      
          absolute md:static z-50
          top-0 left-0
          h-full w-72 md:w-80
          bg-white border-r border-gray-200
          shadow-lg md:shadow-sm
          p-4
          flex flex-col gap-4
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="flex items-center justify-between px-2">
          <div className="flex flex-col gap-1">
            <h1 className="text-lg md:text-xl font-semibold text-gray-900">
              {title}
            </h1>
            <p className="text-xs text-gray-500">Navigation</p>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        <div className=" bg-gray-200" />

        <nav className="flex-1 overflow-y-auto ">
          <List>
            <div className="flex flex-col gap-2 w-full ">
              {items.map((item, index) => (
                <NavLink
                  onClick={handleLinkClick}
                  to={item.to}
                  key={index}
                  className={({ isActive }) =>
                    `
    flex items-center gap-3
    px-4 py-2.5 rounded-xl
    text-sm font-medium
    transition-all duration-200

    ${
      isActive
        ? "bg-blue-100 text-blue-700 shadow-sm"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    }
    `
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </List>
        </nav>
        {quickAction && (
          <div className="w-full pt-3 border-t border-gray-200 ">
            <Button
              theme="dark"
              fullWidth={true}
              onClick={quickAction?.onClick}
            >
              {quickAction?.label}
            </Button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default LeftNav;
