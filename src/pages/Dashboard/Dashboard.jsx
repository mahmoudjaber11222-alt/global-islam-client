import { Outlet, useNavigate } from "react-router";
import TopNav from "../../components/Dashboard/TopNav";
import LeftNav from "../../components/Dashboard/LeftNav";
import useUser from "../../hooks/useUser";

import { useEffect } from "react";
const leftNavActions = [
  { label: "Overview", to: "overview" },
  { label: "Learn Cards", to: "learn-management-cms" },
  {
    label: "Comparative Religion Questions",
    to: "quastion-management-cms"
  },
  { label: "Settings", to: "settings" }
];
function Dashboard() {
  const { user, handleLogout } = useUser();
  const { username } = user || {};
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    if (user === null) navigate("/signin");
  }, [user, navigate]);
  return (
    <div className="h-screen grid grid-rows-[auto_1fr] bg-gray-50">
      {/* Top Navigation */}
      <header className="row-start-1 row-end-2 shadow-sm bg-white z-10">
        <TopNav onLogout={handleLogout} userName={username} />
      </header>

      {/* Main Layout */}
      <div className="row-start-2 row-end-3 grid grid-cols-[auto_1fr] overflow-hidden">
        {/* Left Sidebar */}
        <aside className="bg-white shadow-xl overflow-y-auto">
          <LeftNav items={leftNavActions} />
        </aside>

        {/* Content Area */}
        <main className="overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
