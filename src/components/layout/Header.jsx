import { Menu, Search, Bell, User, Sun, Moon, LogIn, LogOut, UserPlus } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

export default function Header({ setSidebarOpen, darkMode, setDarkMode }) {
  const { isAuthenticated, user, openAuthModal, logout } = useAuth();
  const toggleSidebar = () => setSidebarOpen((s) => !s);
  const toggleDarkMode = () => setDarkMode((d) => !d);

  return (
    <header
      className={`flex items-center justify-between px-4 py-3 shadow sticky top-0 z-20 ${
        darkMode ? "bg-gray-800" : "bg-white"
      }`}
    >
      <div className="flex items-center gap-3">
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

        <Bell
          className={`w-5 h-5 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        />
        
        {/* Authentication Section */}
        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <p className={`text-sm font-medium ${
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
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-full">
              <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            </div>
            <button
              onClick={logout}
              className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors ${
                darkMode ? "text-gray-300" : "text-gray-600"
              }`}
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => openAuthModal('login')}
            className={`flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors`}
          >
            <LogIn className="w-4 h-4" />
            <span className="hidden sm:inline">Sign In</span>
          </button>
        )}
      </div>
    </header>
  );
}
