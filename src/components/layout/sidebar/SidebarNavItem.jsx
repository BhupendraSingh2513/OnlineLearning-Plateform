import { Link } from "react-router-dom";

export default function SidebarNavItem({ item, location, darkMode, collapsed }) {
  const isActive = location.pathname === item.path;

  const baseClass = `
    flex items-center gap-3 px-3 py-2 rounded-md transition-colors
    ${isActive
      ? darkMode
        ? "bg-gray-700 text-indigo-400"
        : "bg-indigo-100 text-indigo-600"
      : darkMode
      ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
      : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"}
  `;

  return (
    <Link to={item.path} className={baseClass}>
      <item.icon className={`${collapsed ? 'w-4 h-4' : 'w-5 h-5'} sm:w-5 sm:h-5`} />
      {!collapsed && <span className="truncate">{item.name}</span>}
    </Link>
  );
}
