import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Bell, User, Lock, LogOut, Mail, Save, Check, Eye, EyeOff, AlertCircle } from "lucide-react";
import { ThemeContext } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";

export default function Settings() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  const { user, logout } = useAuth();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  
  // Password change states
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // Logout confirmation state
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleSaveProfile = () => {
    // Simulate saving profile
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
  };

  const handleChangePassword = async () => {
    setPasswordError("");
    setIsChangingPassword(true);

    // Validation
    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordError("All fields are required");
      setIsChangingPassword(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords don't match");
      setIsChangingPassword(false);
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError("Password must be at least 6 characters long");
      setIsChangingPassword(false);
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError("New password must be different from current password");
      setIsChangingPassword(false);
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real app, you would make an API call here
      setPasswordSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      
      setTimeout(() => {
        setPasswordSuccess(false);
        setShowChangePassword(false);
      }, 2000);
    } catch (error) {
      setPasswordError("Failed to change password. Please try again.");
    } finally {
      setIsChangingPassword(false);
    }
  };

  const resetPasswordForm = () => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
    setPasswordSuccess(false);
    setShowCurrentPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  };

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
                  defaultValue={user?.name || "User"}
                  className={`w-full rounded-lg px-3 py-2 border outline-none ${
                    darkMode
                      ? "bg-gray-700 border-gray-600 text-gray-200"
                      : "bg-gray-100 border-gray-300 text-gray-800"
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm mb-1">Phone Number</label>
                <div className="flex items-center">
                  <Mail size={18} className="text-gray-400 mr-2" />
                  <input
                    type="tel"
                    defaultValue={user?.phoneNumber || ""}
                    className={`w-full rounded-lg px-3 py-2 border outline-none ${
                      darkMode
                        ? "bg-gray-700 border-gray-600 text-gray-200"
                        : "bg-gray-100 border-gray-300 text-gray-800"
                    }`}
                  />
                </div>
              </div>
              <button
                onClick={handleSaveProfile}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  profileSaved
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : darkMode
                    ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                    : "bg-indigo-500 hover:bg-indigo-600 text-white"
                }`}
              >
                {profileSaved ? (
                  <>
                    <Check size={16} />
                    Saved!
                  </>
                ) : (
                  <>
                    <Save size={16} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* 🔹 Theme Section */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            className={`rounded-2xl p-6 shadow-md border ${
              darkMode
                ? "bg-gray-800 border-gray-700"
                : "bg-white border-gray-200"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {darkMode ? (
                  <Moon size={22} className="text-yellow-400" />
                ) : (
                  <Sun size={22} className="text-yellow-500" />
                )}
                <div>
                  <h3 className="text-lg font-semibold">Dark Mode</h3>
                  <p className={`text-sm ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    {darkMode ? "Currently using dark theme" : "Currently using light theme"}
                  </p>
                </div>
              </div>

              {/* Enhanced toggle button */}
              <button
                onClick={toggleDarkMode}
                className={`relative w-16 h-9 flex items-center rounded-full transition-all duration-300 ${
                  darkMode ? "bg-indigo-600" : "bg-gray-300"
                }`}
              >
                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className={`w-7 h-7 bg-white rounded-full shadow-lg flex items-center justify-center transform ${
                    darkMode ? "translate-x-8" : "translate-x-1"
                  }`}
                >
                  {darkMode ? (
                    <Moon size={14} className="text-indigo-600" />
                  ) : (
                    <Sun size={14} className="text-yellow-500" />
                  )}
                </motion.div>
              </button>
            </div>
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

            {/* Password Change Form */}
            {showChangePassword ? (
              <div className="space-y-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Current Password</label>
                  <div className="relative">
                    <input
                      type={showCurrentPassword ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className={`w-full rounded-lg px-3 py-2 pr-10 border outline-none ${
                        darkMode
                          ? "bg-gray-700 border-gray-600 text-gray-200"
                          : "bg-gray-100 border-gray-300 text-gray-800"
                      }`}
                      placeholder="Enter current password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                      className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                    >
                      {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">New Password</label>
                  <div className="relative">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className={`w-full rounded-lg px-3 py-2 pr-10 border outline-none ${
                        darkMode
                          ? "bg-gray-700 border-gray-600 text-gray-200"
                          : "bg-gray-100 border-gray-300 text-gray-800"
                      }`}
                      placeholder="Enter new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                    >
                      {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Confirm New Password</label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`w-full rounded-lg px-3 py-2 pr-10 border outline-none ${
                        darkMode
                          ? "bg-gray-700 border-gray-600 text-gray-200"
                          : "bg-gray-100 border-gray-300 text-gray-800"
                      }`}
                      placeholder="Confirm new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Error/Success Messages */}
                {passwordError && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg">
                    <AlertCircle size={16} />
                    <span className="text-sm">{passwordError}</span>
                  </div>
                )}

                {passwordSuccess && (
                  <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg">
                    <Check size={16} />
                    <span className="text-sm">Password changed successfully!</span>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={handleChangePassword}
                    disabled={isChangingPassword}
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      passwordSuccess
                        ? "bg-green-500 hover:bg-green-600 text-white"
                        : isChangingPassword
                        ? "bg-gray-400 text-white cursor-not-allowed"
                        : "bg-indigo-500 hover:bg-indigo-600 text-white"
                    }`}
                  >
                    {isChangingPassword ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Changing...
                      </>
                    ) : passwordSuccess ? (
                      <>
                        <Check size={16} />
                        Success!
                      </>
                    ) : (
                      <>
                        <Save size={16} />
                        Change Password
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setShowChangePassword(false);
                      resetPasswordForm();
                    }}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row gap-3">
                <button 
                  onClick={() => setShowChangePassword(true)}
                  className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  <Lock size={16} />
                  Change Password
                </button>
                <button 
                  onClick={() => setShowLogoutConfirm(true)}
                  className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </motion.div>

          {/* Logout Confirmation Modal */}
          {showLogoutConfirm && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <div className={`w-full max-w-md rounded-lg shadow-xl ${
                darkMode ? 'bg-gray-800' : 'bg-white'
              }`}>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                      <LogOut className="w-6 h-6 text-red-600 dark:text-red-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      Confirm Logout
                    </h3>
                  </div>
                  <p className={`text-sm mb-6 ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Are you sure you want to logout? You'll need to sign in again to access your account.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowLogoutConfirm(false)}
                      className={`flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors`}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        setShowLogoutConfirm(false);
                        handleLogout();
                      }}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
