import { AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  navItems,
  learningItems,
  communityItems,
  resourcesItems,
} from "./sidebar/SidebarData";
import SidebarNavItem from "./sidebar/SidebarNavItem";
import SidebarDropdown from "./sidebar/SidebarDropdown";
import SidebarAuthSection from "./sidebar/SidebarAuthSection";

export default function Sidebar({ sidebarOpen, setSidebarOpen, collapsed, setCollapsed, darkMode }) {
  const location = useLocation();
  const { isAuthenticated, user, openAuthModal, logout } = useAuth();

  const toggleCollapse = () => setCollapsed((c) => !c);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <div
            onClick={closeSidebar}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-full z-40 ${collapsed ? 'p-1 sm:p-2' : 'p-3 sm:p-4 md:p-5'} shadow-xl transition-all duration-300 ease-in-out border-r ${
          darkMode ? "bg-gray-800/95 backdrop-blur-sm border-gray-700" : "bg-white/95 backdrop-blur-sm border-gray-200"
        }`}
        style={{ width: collapsed ? 64 : 200 }}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          {!collapsed && <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-indigo-600">LearnHub</h2>}
          <button onClick={toggleCollapse}>
            {collapsed ? (
              <Menu className={`${collapsed ? 'w-4 h-4' : 'w-5 h-5'} sm:w-6 sm:h-6 text-indigo-500`} />
            ) : (
              <X className={`${collapsed ? 'w-4 h-4' : 'w-5 h-5'} sm:w-6 sm:h-6 text-indigo-500`} />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => (
            <SidebarNavItem
              key={item.name}
              item={item}
              location={location}
              darkMode={darkMode}
              collapsed={collapsed}
            />
          ))}

          <SidebarDropdown
            title="Learning"
            icon={learningItems[0].icon}
            items={learningItems}
            location={location}
            darkMode={darkMode}
            collapsed={collapsed}
          />

          <SidebarDropdown
            title="Resources"
            icon={resourcesItems[0].icon}
            items={resourcesItems}
            location={location}
            darkMode={darkMode}
            collapsed={collapsed}
          />

          <SidebarDropdown
            title="Community"
            icon={communityItems[0].icon}
            items={communityItems}
            location={location}
            darkMode={darkMode}
            collapsed={collapsed}
          />

          <SidebarAuthSection
            isAuthenticated={isAuthenticated}
            user={user}
            openAuthModal={openAuthModal}
            logout={logout}
            darkMode={darkMode}
            collapsed={collapsed}
          />
        </nav>
      </aside>
    </>
  );
}
