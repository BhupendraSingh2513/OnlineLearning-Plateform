// import { useState, useEffect } from "react";
// import Header from "./Header";
// import Sidebar from "./Sidebar";
// import Footer from "./Footer";
// import CourseCard from "./CourseCard";

import { useEffect, useState } from "react";
import Sidebar from "./layout/Sidebar";
import Header from "./layout/Header";
import CourseCard from "./layout/CourseCard";
import Footer from "./layout/Footer";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div
      className={`flex h-screen transition-colors duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
      }`}
    >
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        darkMode={darkMode}
      />

      <div className="flex flex-col flex-1 min-w-0">
        <Header
          setSidebarOpen={setSidebarOpen}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <main className="p-4 sm:p-6 md:p-8 overflow-auto flex-1">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4">
            Welcome Back!
          </h2>
          <p className="mb-8 text-gray-600 dark:text-gray-400 text-sm sm:text-base">
            Continue learning and track your progress across different courses.
          </p>

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {[1, 2, 3, 4, 5, 6].map((course) => (
              <CourseCard key={course} title={`Course ${course}`} darkMode={darkMode} />
            ))}
         </div>

        </main>

        <Footer/>
      </div>
    </div>
  );
}
