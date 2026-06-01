import { Outlet, useNavigate } from "react-router";
import TopNavigation from "./TopNavigation/TopNavigation";
import LeftNavigation from "./LeftNavigation/LeftNavigation";
import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";

import { DashboardProvider } from "../../context/DashboardContext";

function AdminDashboardMain({ handleHaveNavbar }) {
  const [showLeftNav, setShowLeftNav] = useState(true);
  const { tokens } = useTheme();

  useEffect(() => {
    handleHaveNavbar?.(false);
  }, [handleHaveNavbar]);

  function handleMenuClick() {
    setShowLeftNav((prev) => !prev);
  }

  const gridCols = showLeftNav
    ? "md:grid-cols-[minmax(280px,320px)_minmax(0,1fr)]"
    : "grid-cols-1";

  return (
    <DashboardProvider>
      <div
        className={`relative min-h-screen w-full ${tokens.background} ${tokens.textPrimary} flex justify-center px-4 md:px-6 lg:px-8 pb-10 pt-6`}
      >
        {showLeftNav && (
          <div
            className="fixed inset-0 z-30 bg-slate-950/60 md:hidden"
            aria-hidden="true"
            onClick={() => setShowLeftNav(false)}
          />
        )}
        <div
          className={`w-full max-w-[1400px] grid gap-5 ${gridCols} grid-rows-[96px_minmax(0,1fr)]`}
        >
          <div
            className={`col-span-full row-start-1 row-end-2 rounded-3xl border ${tokens.border} ${tokens.surface} shadow ${tokens.shadow} px-4 py-5 md:px-6`}
          >
            <TopNavigation handleMenuClick={handleMenuClick} />
          </div>

          {showLeftNav && (
            <aside className="row-start-2 row-end-3 md:row-start-2 md:col-start-1 md:col-end-2">
              <div className="h-full">
                <LeftNavigation onClose={() => setShowLeftNav(false)} />
              </div>
            </aside>
          )}

          <main
            className={`row-start-2 row-end-3 col-span-full ${tokens.background} ${
              showLeftNav ? "md:col-start-2 md:col-end-3" : ""
            }`}
          >
            <Outlet />
          </main>
        </div>
      </div>
    </DashboardProvider>
  );
}

export default AdminDashboardMain;
