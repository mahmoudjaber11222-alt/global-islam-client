import { IoIosMenu } from "react-icons/io";
import { useTheme } from "../../../context/ThemeContext";
import { IoIosLogOut } from "react-icons/io";
import { Link } from "react-router";
import { useUser } from "../../../context/userDataContext";

function TopNavigation({ handleMenuClick, name = "Admin" }) {
  const { tokens } = useTheme();
  const { adminCredintals, handleAdmin } = useUser();
  // const {} = useUser();
  return (
    <header className="w-full h-full flex items-center justify-between gap-8">
      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={handleMenuClick}
          className={`p-2 rounded-2xl border ${tokens.border} ${tokens.shadow} ${tokens.hover} transition duration-200 grid place-items-center ${tokens.textPrimary}`}
        >
          <IoIosMenu className="w-6 h-6" />
        </button>

        <div>
          <p
            className={`text-xs tracking-[0.25em] uppercase ${tokens.textMuted}`}
          >
            Admin Hub
          </p>
          <h1 className={`text-xl font-semibold ${tokens.textPrimary}`}>
            Dashboard Overview
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="flex flex-col gap-1 text-right text-sm">
          <span className={`capitalize font-semibold ${tokens.textPrimary}`}>
            {adminCredintals.username}
          </span>
          <span className={`text-xs ${tokens.textMuted}`}>
            Role: Dashboard Admin
          </span>
        </div>
        <div
          className={`capitalize w-10 h-10 rounded-full border ${tokens.border} ${tokens.surface} grid place-items-center ${tokens.shadow}`}
        >
          <span className={`capitalize font-semibold ${tokens.textPrimary}`}>
            {adminCredintals.username[0]}
          </span>
        </div>{" "}
        <Link
          to={"/"}
          onClick={() => {
            handleAdmin(false);
          }}
        >
          <IoIosLogOut className={"text-red-500  rounded-md"} size={28} />
        </Link>
      </div>
    </header>
  );
}

export default TopNavigation;
