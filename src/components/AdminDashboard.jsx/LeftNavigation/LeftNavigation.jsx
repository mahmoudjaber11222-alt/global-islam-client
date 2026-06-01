import Item from "./Item";
import List from "./List";
import { HiOutlineHome, HiOutlineCog, HiOutlineX } from "react-icons/hi";
import { useTheme } from "../../../context/ThemeContext";
import { useLocation } from "react-router";

function LeftNavigation({ onClose }) {
  const { tokens } = useTheme();
  const location = useLocation();
  const itemList = [
    {
      name: "overview",
      icon: <HiOutlineHome className="w-5 h-5 text-current" />,
      navigateTo: "overview",
      id: 1
    },
    {
      name: "settings",
      icon: <HiOutlineCog className="w-5 h-5 text-current" />,
      navigateTo: "settings",
      id: 3
    }
  ];

  return (
    <nav
      className={`fixed inset-y-0 left-0 z-40 flex h-full w-[90%] max-w-[320px] flex-col gap-8 rounded-3xl border ${tokens.border} ${tokens.surface} ${tokens.shadow} px-6 py-6 transition-transform duration-200 ease-out md:static md:w-full md:max-w-none md:rounded-[2.25rem]`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={`text-xs uppercase tracking-[0.4em] ${tokens.textMuted}`}>
            Islamic CMS
          </p>
          <h2 className={`text-2xl font-semibold ${tokens.textPrimary}`}>Admin</h2>
          <p className={`text-xs ${tokens.textMuted} mt-1`}>Premium insights</p>
        </div>
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => onClose?.()}
          className={`rounded-2xl border ${tokens.border} ${tokens.hover} p-2 md:hidden`}
        >
          <HiOutlineX className="h-5 w-5" />
        </button>
      </div>
      <div className="flex h-full flex-col gap-6">
        <List>
          {itemList.map((item) => {
            const targetPath = `/dashboard/${item.navigateTo}`;
            const isActive =
              location.pathname === targetPath ||
              (item.navigateTo === "overview" && location.pathname === "/dashboard");

            return (
              <Item
                key={item.id}
                name={item.name}
                icon={item.icon}
                navigateTo={item.navigateTo}
                onSelect={() => onClose?.()}
                active={isActive}
              />
            );
          })}
        </List>
        <div className={`mt-auto text-xs tracking-wide ${tokens.textMuted}`}>
          v1.4.0
        </div>
      </div>
    </nav>
  );
}

export default LeftNavigation;
