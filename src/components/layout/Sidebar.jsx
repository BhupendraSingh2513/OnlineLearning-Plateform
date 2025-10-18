import { AnimatePresence } from "framer-motion";
import {
  X,
  Menu,
  LayoutDashboard,
  BookOpen,
  Settings,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  collapsed,
  setCollapsed,
  darkMode,
}) {
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Courses", icon: BookOpen, path: "/courses" },
    { name: "Assignments", icon: BookOpen, path: "/assignments" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  const toggleCollapse = () => setCollapsed((c) => !c);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <div
            key="overlay"
            onClick={closeSidebar}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <aside
            key="mobileSidebar"
            className={`fixed top-0 left-0 h-full w-64 z-40 p-5 shadow-lg ${
              darkMode ? "bg-gray-800" : "bg-white"
            } lg:hidden`}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-indigo-600">LearnHub</h2>
              <button onClick={closeSidebar}>
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={closeSidebar}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                    location.pathname === item.path
                      ? darkMode
                        ? "bg-gray-700 text-indigo-400"
                        : "bg-indigo-100 text-indigo-600"
                      : darkMode
                      ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                      : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              ))}
            </nav>
          </aside>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col h-full p-5 shadow-xl transition-all duration-300 ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
        style={{ width: collapsed ? 80 : 256 }}
      >
        <div className="flex items-center justify-between mb-6">
          {!collapsed && (
            <h2 className="text-2xl font-bold text-indigo-600 truncate">
              LearnHub
            </h2>
          )}
          <button onClick={toggleCollapse}>
            {collapsed ? (
              <Menu className="w-6 h-6 text-indigo-500" />
            ) : (
              <X className="w-6 h-6 text-indigo-500" />
            )}
          </button>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                location.pathname === item.path
                  ? darkMode
                    ? "bg-gray-700 text-indigo-400"
                    : "bg-indigo-100 text-indigo-600"
                  : darkMode
                  ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                  : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {!collapsed && <span className="truncate">{item.name}</span>}
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
