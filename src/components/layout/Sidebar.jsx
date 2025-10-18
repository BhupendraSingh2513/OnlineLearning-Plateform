import { AnimatePresence } from "framer-motion";
import {
  X,
  Menu,
  LayoutDashboard,
  BookOpen,
  Settings,
  LogIn,
  LogOut,
  User,
  UserPlus,
  ChevronDown,
  GraduationCap,
  FileText,
  Mic,
  Award,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useState, useEffect, useRef } from "react";

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  collapsed,
  setCollapsed,
  darkMode,
}) {
  const location = useLocation();
  const { isAuthenticated, user, openAuthModal, logout } = useAuth();
  const [showAuthDropdown, setShowAuthDropdown] = useState(false);
  const [showLearningDropdown, setShowLearningDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const learningDropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowAuthDropdown(false);
      }
      if (learningDropdownRef.current && !learningDropdownRef.current.contains(event.target)) {
        setShowLearningDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  const learningItems = [
    { name: "Courses", icon: BookOpen, path: "/courses" },
    { name: "Assignments", icon: FileText, path: "/assignments" },
    { name: "Mock Interview", icon: Mic, path: "/mock-interview" },
    { name: "My Certificates", icon: Award, path: "/certificates" },
  ];

  const toggleCollapse = () => setCollapsed((c) => !c);
  const closeSidebar = () => setSidebarOpen(false);

  // Check if any learning item is active
  const isLearningActive = () => {
    return learningItems.some(item => location.pathname === item.path);
  };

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

              {/* Learning Dropdown */}
              <div className="relative" ref={learningDropdownRef}>
                <button
                  onClick={() => setShowLearningDropdown(!showLearningDropdown)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md transition-colors ${
                    isLearningActive()
                      ? darkMode
                        ? "bg-gray-700 text-indigo-400"
                        : "bg-indigo-100 text-indigo-600"
                      : darkMode
                      ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                      : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-5 h-5" />
                    <span>Learning</span>
                  </div>
                  <ChevronDown className={`w-4 h-4 transition-transform ${
                    showLearningDropdown ? 'rotate-180' : ''
                  }`} />
                </button>
                
                {showLearningDropdown && (
                  <div className={`mt-2 ml-4 space-y-2 ${
                    darkMode ? 'bg-gray-800' : 'bg-gray-50'
                  } rounded-md p-2`}>
                    {learningItems.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => {
                          setShowLearningDropdown(false);
                          closeSidebar();
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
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
              
              {/* Authentication Section */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <div className={`flex items-center gap-3 px-3 py-2 rounded-md ${
                      darkMode ? "bg-gray-700" : "bg-gray-50"
                    }`}>
                      <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-full">
                        <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium truncate ${
                          darkMode ? "text-gray-200" : "text-gray-800"
                        }`}>
                          {user?.name}
                        </p>
                        <p className={`text-xs truncate ${
                          darkMode ? "text-gray-400" : "text-gray-500"
                        }`}>
                          {user?.phoneNumber}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        closeSidebar();
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                        darkMode
                          ? "text-gray-300 hover:text-red-400 hover:bg-gray-700"
                          : "text-gray-700 hover:text-red-600 hover:bg-red-50"
                      }`}
                    >
                      <LogOut className="w-5 h-5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setShowAuthDropdown(!showAuthDropdown)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md transition-colors ${
                        darkMode
                          ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                          : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <LogIn className="w-5 h-5" />
                        <span>Authentication</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 transition-transform ${
                        showAuthDropdown ? 'rotate-180' : ''
                      }`} />
                    </button>
                    
                    {showAuthDropdown && (
                      <div className={`mt-2 ml-4 space-y-2 ${
                        darkMode ? 'bg-gray-800' : 'bg-gray-50'
                      } rounded-md p-2`}>
                        <button
                          onClick={() => {
                            openAuthModal('login');
                            setShowAuthDropdown(false);
                            closeSidebar();
                          }}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                            darkMode
                              ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                              : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                          }`}
                        >
                          <LogIn className="w-4 h-4" />
                          <span>Log In</span>
                        </button>
                        <button
                          onClick={() => {
                            openAuthModal('signup');
                            setShowAuthDropdown(false);
                            closeSidebar();
                          }}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                            darkMode
                              ? "text-gray-300 hover:text-green-400 hover:bg-gray-700"
                              : "text-gray-700 hover:text-green-600 hover:bg-green-50"
                          }`}
                        >
                          <UserPlus className="w-4 h-4" />
                          <span>Sign Up</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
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

          {/* Learning Dropdown */}
          <div className="relative" ref={learningDropdownRef}>
            <button
              onClick={() => setShowLearningDropdown(!showLearningDropdown)}
              className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
                isLearningActive()
                  ? darkMode
                    ? "bg-gray-700 text-indigo-400"
                    : "bg-indigo-100 text-indigo-600"
                  : darkMode
                  ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                  : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
              }`}
              title={collapsed ? "Learning" : ""}
            >
              <GraduationCap className="w-5 h-5" />
              {!collapsed && (
                <>
                  <span className="truncate">Learning</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${
                    showLearningDropdown ? 'rotate-180' : ''
                  }`} />
                </>
              )}
            </button>
            
            {!collapsed && showLearningDropdown && (
              <div className={`mt-2 ml-4 space-y-2 ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              } rounded-md p-2`}>
                {learningItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setShowLearningDropdown(false)}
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
                    <span className="truncate">{item.name}</span>
                  </Link>
                ))}
              </div>
            )}
            
            {collapsed && showLearningDropdown && (
              <div className={`absolute left-full top-0 ml-2 space-y-2 ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              } rounded-md p-2 shadow-lg border border-gray-200 dark:border-gray-700`}>
                {learningItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setShowLearningDropdown(false)}
                    className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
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
          
          {/* Authentication Section */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
            {isAuthenticated ? (
              <div className="space-y-2">
                {!collapsed ? (
                  <div className={`flex items-center gap-3 px-3 py-2 rounded-md ${
                    darkMode ? "bg-gray-700" : "bg-gray-50"
                  }`}>
                    <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-full">
                      <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${
                        darkMode ? "text-gray-200" : "text-gray-800"
                      }`}>
                        {user?.name}
                      </p>
                      <p className={`text-xs truncate ${
                        darkMode ? "text-gray-400" : "text-gray-500"
                      }`}>
                        {user?.phoneNumber}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-center">
                    <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-full">
                      <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    </div>
                  </div>
                )}
                <button
                  onClick={logout}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
                    darkMode
                      ? "text-gray-300 hover:text-red-400 hover:bg-gray-700"
                      : "text-gray-700 hover:text-red-600 hover:bg-red-50"
                  }`}
                  title={collapsed ? "Sign Out" : ""}
                >
                  <LogOut className="w-5 h-5" />
                  {!collapsed && <span className="truncate">Sign Out</span>}
                </button>
              </div>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setShowAuthDropdown(!showAuthDropdown)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
                    darkMode
                      ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                      : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                  }`}
                  title={collapsed ? "Authentication" : ""}
                >
                  <LogIn className="w-5 h-5" />
                  {!collapsed && (
                    <>
                      <span className="truncate">Authentication</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${
                        showAuthDropdown ? 'rotate-180' : ''
                      }`} />
                    </>
                  )}
                </button>
                
                {!collapsed && showAuthDropdown && (
                  <div className={`mt-2 ml-4 space-y-2 ${
                    darkMode ? 'bg-gray-800' : 'bg-gray-50'
                  } rounded-md p-2`}>
                    <button
                      onClick={() => {
                        openAuthModal('login');
                        setShowAuthDropdown(false);
                      }}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
                        darkMode
                          ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                          : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                      }`}
                    >
                      <LogIn className="w-4 h-4" />
                      <span className="truncate">Log In</span>
                    </button>
                    <button
                      onClick={() => {
                        openAuthModal('signup');
                        setShowAuthDropdown(false);
                      }}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
                        darkMode
                          ? "text-gray-300 hover:text-green-400 hover:bg-gray-700"
                          : "text-gray-700 hover:text-green-600 hover:bg-green-50"
                      }`}
                    >
                      <UserPlus className="w-4 h-4" />
                      <span className="truncate">Sign Up</span>
                    </button>
                  </div>
                )}
                
                {collapsed && showAuthDropdown && (
                  <div className={`absolute left-full top-0 ml-2 space-y-2 ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  } rounded-md p-2 shadow-lg border border-gray-200 dark:border-gray-700`}>
                    <button
                      onClick={() => {
                        openAuthModal('login');
                        setShowAuthDropdown(false);
                      }}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
                        darkMode
                          ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
                          : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
                      }`}
                    >
                      <LogIn className="w-4 h-4" />
                      <span>Log In</span>
                    </button>
                    <button
                      onClick={() => {
                        openAuthModal('signup');
                        setShowAuthDropdown(false);
                      }}
                      className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
                        darkMode
                          ? "text-gray-300 hover:text-green-400 hover:bg-gray-700"
                          : "text-gray-700 hover:text-green-600 hover:bg-green-50"
                      }`}
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Sign Up</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </nav>
      </aside>
    </>
  );
}
