import { useRef, useState, useEffect } from "react";
import { LogIn, LogOut, User, UserPlus, ChevronDown } from "lucide-react";

export default function SidebarAuthSection({
  isAuthenticated,
  user,
  openAuthModal,
  logout,
  darkMode,
  collapsed,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (isAuthenticated) {
    return (
      <div className="space-y-2 border-t pt-2 mt-2 border-gray-200 dark:border-gray-700">
        {!collapsed && (
          <div
            className={`flex items-center gap-3 px-3 py-2 rounded-md ${
              darkMode ? "bg-gray-700" : "bg-gray-50"
            }`}
          >
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-full">
              <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            </div>
            <div className="flex-1">
              <p
                className={`text-sm font-medium truncate ${
                  darkMode ? "text-gray-200" : "text-gray-800"
                }`}
              >
                {user?.name}
              </p>
              <p
                className={`text-xs truncate ${
                  darkMode ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {user?.phoneNumber}
              </p>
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
        >
          <LogOut className={`${collapsed ? 'w-4 h-4' : 'w-5 h-5'} sm:w-5 sm:h-5`} />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    );
  }

  return (
    <div ref={ref} className="border-t pt-2 mt-2 border-gray-200 dark:border-gray-700">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
          darkMode
            ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
            : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
        }`}
      >
        <LogIn className="w-5 h-5" />
        {!collapsed && (
          <>
            <span>Authentication</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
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
          <button
            onClick={() => {
              openAuthModal("login");
              setOpen(false);
            }}
            className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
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
              openAuthModal("signup");
              setOpen(false);
            }}
            className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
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
  );
}
