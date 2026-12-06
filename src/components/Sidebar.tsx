// Provides navigation links to the dashboard and settings pages.
import { NavLink } from "react-router-dom";
import { LayoutDashboard, Settings } from "lucide-react";

const linkStyle = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-2 rounded px-3 py-2 ${isActive ? "bg-blue-600 text-white" : ""}`;

export default function Sidebar() {
  return (
    <nav className="flex gap-2 border-b p-3 dark:border-gray-700 md:w-52 md:flex-col md:border-b-0 md:border-r">
      <NavLink to="/" className={linkStyle}>
        <LayoutDashboard size={18} /> Dashboard
      </NavLink>
      <NavLink to="/settings" className={linkStyle}>
        <Settings size={18} /> Settings
      </NavLink>
    </nav>
  );
}