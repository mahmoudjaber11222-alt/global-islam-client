import { Link } from "react-router";
import { useTheme } from "../../../context/ThemeContext";

function Item({ name, icon, navigateTo, onSelect, active }) {
  const { tokens } = useTheme();
  const baseClasses = `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold capitalize transition duration-200 ${tokens.hover}`;
  const activeClasses = `bg-white/10 border ${tokens.border} ${tokens.shadow} ${tokens.primary}`;
  const inactiveClasses = `${tokens.textMuted}`;

  return (
    <li>
      <Link
        onClick={onSelect}
        to={navigateTo}
        aria-current={active ? "page" : undefined}
        className={`${baseClasses} ${active ? activeClasses : inactiveClasses}`}
      >
        {icon}
        <span className="tracking-wide">{name}</span>
      </Link>
    </li>
  );
}

export default Item;
