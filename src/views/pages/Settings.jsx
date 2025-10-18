import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Bell, User, Lock, LogOut, Mail } from "lucide-react";
import { ThemeContext } from "../../contexts/ThemeContext";

export default function Settings() {
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode ? "text-gray-100 bg-gray-900" : "text-gray-900 bg-gray-50"
      }`}
    >
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-3xl font-semibold mb-6">Settings</h2>

        <div className="space-y-6">
          {/* 🔹 Profile Section */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className={`rounded-2xl p-6 shadow-md border ${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <div className="flex items-center gap-4 mb-4">
              <User className="text-indigo-500" size={22} />
              <h3 className="text-lg font-semibold">Profile Settings</h3>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-sm mb-1">Full Name</label>
                <input
                  type="text"
                  defaultValue="Aadi Singh"
                  className={`w-full rounded-lg px-3 py-2 border outline-none ${
                    darkMode
                      ? "bg-gray-700 border-gray-600"
                      : "bg-gray-100 border-gray-300"
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Email</label>
                <div className="flex items-center">
                  <Mail size={18} className="text-gray-400 mr-2" />
                  <input
                    type="email"
                    defaultValue="aadisingh@example.com"
                    className={`w-full rounded-lg px-3 py-2 border outline-none ${
                      darkMode
                        ? "bg-gray-700 border-gray-600"
                        : "bg-gray-100 border-gray-300"
                    }`}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* 🔹 Theme Section */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className={`rounded-2xl p-6 shadow-md border flex justify-between items-center ${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <div className="flex items-center gap-3">
              {darkMode ? (
                <Moon size={22} className="text-yellow-400" />
              ) : (
                <Sun size={22} className="text-yellow-500" />
              )}
              <h3 className="text-lg font-semibold">Dark Mode</h3>
            </div>

            {/* Working toggle button */}
            <button
              onClick={toggleDarkMode}
              className={`relative w-14 h-8 flex items-center rounded-full transition-colors duration-300 ${
                darkMode ? "bg-indigo-600" : "bg-gray-300"
              }`}
            >
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`w-6 h-6 bg-white rounded-full shadow-md transform ${
                  darkMode ? "translate-x-7" : "translate-x-1"
                }`}
              />
            </button>
          </motion.div>

          {/* 🔹 Notification Settings */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className={`rounded-2xl p-6 shadow-md border ${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <Bell size={22} className="text-indigo-500" />
              <h3 className="text-lg font-semibold">Notifications</h3>
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={() =>
                    setEmailNotifications(!emailNotifications)
                  }
                  className="accent-indigo-500 w-4 h-4"
                />
                Email Notifications
              </label>
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={pushNotifications}
                  onChange={() =>
                    setPushNotifications(!pushNotifications)
                  }
                  className="accent-indigo-500 w-4 h-4"
                />
                Push Notifications
              </label>
            </div>
          </motion.div>

          {/* 🔹 Account Section */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className={`rounded-2xl p-6 shadow-md border ${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <Lock size={22} className="text-indigo-500" />
              <h3 className="text-lg font-semibold">Account Security</h3>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm">
                <Lock size={16} />
                Change Password
              </button>
              <button className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm">
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
