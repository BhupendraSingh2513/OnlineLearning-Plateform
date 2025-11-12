import { useState, useEffect, useContext } from "react";
import Sidebar from "./layout/Sidebar";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import AuthModal from "./AuthModal";
import { ThemeProvider, ThemeContext } from "../contexts/ThemeContext";
import { AuthProvider, useAuth } from "../contexts/AuthContext";

export default function Layout({ children }) {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LayoutContent>{children}</LayoutContent>
      </ThemeProvider>
    </AuthProvider>
  );
}

function LayoutContent({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { darkMode, setDarkMode } = useContext(ThemeContext);

  // Auto-collapse sidebar on screens < 1024px for better responsiveness
  useEffect(() => {
    const handleResize = () => {
      setCollapsed(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      className={`flex h-screen transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        darkMode={darkMode}
      />

      {/* Main Section */}
      <div className={`flex flex-col flex-1 min-w-0 ${sidebarOpen ? 'ml-16 lg:ml-0' : ''} transition-all duration-300 ease-in-out`}>
        {/* Header */}
        <Header
          setSidebarOpen={setSidebarOpen}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        {/* Page Content */}
        <main className={`flex-1 overflow-auto p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 relative ${
          darkMode
            ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
            : "bg-gradient-to-br from-gray-50 via-white to-gray-100"
        }`}>
          {/* Enhanced background pattern */}
          <div className={`absolute inset-0 opacity-3 ${
            darkMode
              ? "bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)]"
              : "bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.08)_1px,transparent_0)]"
          } bg-[length:24px_24px] animate-pulse-slow`}></div>
          {/* Additional gradient overlay */}
          <div className={`absolute inset-0 opacity-20 ${
            darkMode
              ? "bg-gradient-to-br from-indigo-900/20 via-transparent to-purple-900/20"
              : "bg-gradient-to-br from-indigo-50/30 via-transparent to-purple-50/30"
          }`}></div>
          <div className="relative z-10">
            {children}
          </div>
        </main>

        {/* Footer */}
        <Footer/>
      </div>

      {/* Auth Modal */}
      <AuthModalWrapper />
    </div>
  );
}

// Separate component to use AuthContext hook
function AuthModalWrapper() {
  const { showAuthModal } = useAuth();
  const { darkMode } = useContext(ThemeContext);

  return showAuthModal ? <AuthModal darkMode={darkMode} /> : null;
}
