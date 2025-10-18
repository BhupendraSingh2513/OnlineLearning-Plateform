import { useState, useEffect } from "react";
import Sidebar from "./layout/Sidebar";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import AuthModal from "./AuthModal";
import { ThemeContext } from "../contexts/ThemeContext";
import { AuthProvider, useAuth } from "../contexts/AuthContext";

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    // Load dark mode preference from localStorage
    const savedDarkMode = localStorage.getItem('darkMode');
    return savedDarkMode ? JSON.parse(savedDarkMode) : false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    // Save dark mode preference to localStorage
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <AuthProvider>
      <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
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
          <div className="flex flex-col flex-1 min-w-0">
            {/* Header */}
            <Header
              setSidebarOpen={setSidebarOpen}
              darkMode={darkMode}
              setDarkMode={setDarkMode}
            />

            {/* Page Content */}
            <main className="flex-1 overflow-auto p-4 sm:p-6 md:p-8">
              {children}
            </main>

            {/* Footer */}
            <Footer/>
          </div>
        </div>
        
        {/* Auth Modal */}
        <AuthModalWrapper darkMode={darkMode} />
      </ThemeContext.Provider>
    </AuthProvider>
  );
}

// Separate component to use AuthContext hook
function AuthModalWrapper({ darkMode }) {
  const { showAuthModal } = useAuth();
  
  return showAuthModal ? <AuthModal darkMode={darkMode} /> : null;
}
