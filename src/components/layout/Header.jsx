import { Menu, Search, Bell, User, Sun, Moon, LogIn, LogOut, UserPlus, GraduationCap, ChevronDown } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Header({ setSidebarOpen, darkMode, setDarkMode }) {
  const { isAuthenticated, user, openAuthModal, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen((s) => !s);
  const toggleDarkMode = () => setDarkMode((d) => !d);

  return (
    <header
      className={`flex items-center justify-between px-3 sm:px-4 py-3 sm:py-4 shadow-lg backdrop-blur-sm sticky top-0 z-20 border-b ${
        darkMode
          ? "bg-gray-800/95 border-gray-700"
          : "bg-white/95 border-gray-200"
      }`}
    >
      <div className="flex items-center gap-2 sm:gap-4">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <Menu
            className={`w-5 h-5 sm:w-6 sm:h-6 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          />
        </button>

        {/* Logo Section */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="p-1.5 sm:p-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl">
            <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              LearnHub
            </h1>
            <p className={`text-xs ${darkMode ? "text-gray-400" : "text-gray-500"}`}>
              Online Learning Platform
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
        {/* Enhanced Search Bar */}
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search courses, topics..."
            className={`border-2 rounded-full px-4 sm:px-5 py-2 sm:py-3 text-sm w-32 sm:w-48 md:w-64 lg:w-80 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 hover:shadow-lg ${
              darkMode
                ? "bg-gray-700/50 border-gray-600 text-gray-200 placeholder-gray-400 backdrop-blur-sm hover:bg-gray-700/70"
                : "bg-gray-50/50 border-gray-300 text-gray-800 placeholder-gray-500 backdrop-blur-sm hover:bg-gray-50/70"
            }`}
          />
          <Search className="absolute right-3 sm:right-4 top-2.5 sm:top-3.5 w-4 h-4 text-gray-400 transition-colors" />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          className={`p-2 sm:p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
            darkMode
              ? "bg-yellow-400/10 hover:bg-yellow-400/20 text-yellow-400"
              : "bg-gray-100 hover:bg-gray-200 text-gray-600"
          }`}
        >
          {darkMode ? (
            <Sun className="w-4 h-4 sm:w-5 sm:h-5" />
          ) : (
            <Moon className="w-4 h-4 sm:w-5 sm:h-5" />
          )}
        </button>

        {/* Notifications */}
        <button className={`relative p-2 sm:p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
          darkMode
            ? "text-gray-300 hover:bg-gray-700"
            : "text-gray-600 hover:bg-gray-100"
        }`}>
          <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="absolute -top-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
        </button>

        {/* Authentication Section */}
        {isAuthenticated ? (
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden md:block text-right">
              <p className={`text-xs sm:text-sm font-semibold ${
                darkMode ? "text-gray-200" : "text-gray-800"
              }`}>
                {user?.name}
              </p>
              <p className={`text-xs ${
                darkMode ? "text-gray-400" : "text-gray-500"
              }`}>
                {user?.phoneNumber}
              </p>
            </div>
            <div className="relative">
              <div className="p-2 sm:p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl">
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
            </div>
            <button
              onClick={logout}
              className={`p-2 sm:p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                darkMode
                  ? "text-gray-300 hover:bg-red-900/50 hover:text-red-400"
                  : "text-gray-600 hover:bg-red-50 hover:text-red-600"
              }`}
              title="Sign Out"
            >
              <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        ) : (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`p-2 sm:p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
                darkMode
                  ? "text-gray-300 hover:bg-gray-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
              title="Account"
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5" />
              <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
            </button>

            {dropdownOpen && (
              <div className={`absolute right-0 mt-2 w-40 sm:w-48 rounded-xl shadow-lg border z-50 ${
                darkMode
                  ? "bg-gray-800 border-gray-700"
                  : "bg-white border-gray-200"
              }`}>
                <div className="py-2">
                  <button
                    onClick={() => {
                      openAuthModal('signup');
                      setDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-3 transition-colors ${
                      darkMode
                        ? "text-gray-200 hover:bg-gray-700"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <UserPlus className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="text-sm sm:text-base">Sign Up</span>
                  </button>
                  <button
                    onClick={() => {
                      navigate('/settings');
                      setDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-3 transition-colors ${
                      darkMode
                        ? "text-gray-200 hover:bg-gray-700"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <User className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="text-sm sm:text-base">Profile</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
