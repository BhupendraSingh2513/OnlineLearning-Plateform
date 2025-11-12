import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

export default function SidebarDropdown({
  title,
  icon: Icon,
  items,
  location,
  darkMode,
  collapsed,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const isActive = items.some((item) => location.pathname === item.path);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
          isActive
            ? darkMode
              ? "bg-gray-700 text-indigo-400"
              : "bg-indigo-100 text-indigo-600"
            : darkMode
            ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
            : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
        }`}
        title={collapsed ? title : ""}
      >
        <Icon className={`${collapsed ? 'w-4 h-4' : 'w-5 h-5'} sm:w-5 sm:h-5`} />
        {/* eslint-disable-next-line no-unused-vars */}
        {Icon && null}
        {!collapsed && (
          <>
            <span className="truncate">{title}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                open ? "rotate-180" : ""
              }`}
            />
          </>
        )}
      </button>

      {!collapsed && open && (
        <div
          className={`mt-2 ml-4 space-y-2 ${
            darkMode ? "bg-gray-800" : "bg-gray-50"
          } rounded-md p-2`}
        >
          {items.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
                location.pathname === item.path
                  ? darkMode
                    ? "bg-gray-700 text-indigo-400"
                    : "bg-indigo-100 text-indigo-600"
                  : darkMode
                  ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                  : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.name}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
