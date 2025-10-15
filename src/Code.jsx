import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Search,
  Bell,
  User,
  BookOpen,
  Settings,
  LayoutDashboard,
  Sun,
  Moon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeaderWithSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile
  const [collapsed, setCollapsed] = useState(false); // desktop collapse
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const toggleSidebar = () => setSidebarOpen((s) => !s);
  const closeSidebar = () => setSidebarOpen(false);
  const toggleDarkMode = () => setDarkMode((d) => !d);
  const toggleCollapse = () => setCollapsed((c) => !c);

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Courses", icon: BookOpen },
    { name: "My Learning", icon: BookOpen },
    { name: "Assignments", icon: BookOpen },
    { name: "Settings", icon: Settings },
  ];

  return (
    <div
      className={`flex h-screen transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Overlay for mobile */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            className="fixed inset-0 bg-black z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            key="mobileSidebar"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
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
                <button
                  key={item.name}
                  onClick={closeSidebar}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                    darkMode
                      ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                      : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              ))}
            </nav>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar (Collapsible) */}
      <motion.aside
        animate={{ width: collapsed ? 80 : 256 }}
        transition={{ duration: 0.25 }}
        className={`hidden lg:flex flex-col h-full p-5 shadow-xl ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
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
            <button
              key={item.name}
              className={`flex items-center w-full gap-3 px-3 py-2 rounded-md transition-colors ${
                darkMode
                  ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                  : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {!collapsed && <span className="truncate">{item.name}</span>}
            </button>
          ))}
        </nav>
      </motion.aside>

      {/* Main Section */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Header */}
        <header
          className={`flex items-center justify-between px-4 py-3 shadow sticky top-0 z-20 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <div className="flex items-center gap-3">
            {/* Mobile toggle */}
            <button onClick={toggleSidebar} className="lg:hidden">
              <Menu
                className={`w-6 h-6 ${
                  darkMode ? "text-gray-300" : "text-gray-700"
                }`}
              />
            </button>
            <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-indigo-600">
              Online Learning Platform
            </h1>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search courses..."
                className={`border rounded-full px-4 py-2 text-sm w-40 sm:w-56 md:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  darkMode
                    ? "bg-gray-700 border-gray-600 text-gray-200"
                    : "bg-white border-gray-300 text-gray-800"
                }`}
              />
              <Search className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
            </div>

            <button onClick={toggleDarkMode}>
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>

            <button>
              <Bell
                className={`w-5 h-5 ${
                  darkMode ? "text-gray-300" : "text-gray-600"
                }`}
              />
            </button>

            <button>
              <User
                className={`w-5 h-5 ${
                  darkMode ? "text-gray-300" : "text-gray-600"
                }`}
              />
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 sm:p-6 md:p-8 overflow-auto">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4">
            Welcome Back!
          </h2>
          <p className="mb-8 text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Continue learning and track your progress across different courses.
          </p>

          <div
            className={`grid gap-6 ${
              collapsed
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            }`}
          >
            {[1, 2, 3, 4, 5, 6].map((course) => (
              <motion.div
                key={course}
                whileHover={{ scale: 1.03 }}
                className={`rounded-2xl shadow-md p-5 transition-colors cursor-pointer ${
                  darkMode
                    ? "bg-gray-800 hover:bg-gray-700"
                    : "bg-white hover:bg-indigo-50"
                }`}
              >
                <h3 className="text-lg font-semibold text-indigo-600 mb-2">
                  Course {course}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Learn the fundamentals of modern web development.
                </p>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
