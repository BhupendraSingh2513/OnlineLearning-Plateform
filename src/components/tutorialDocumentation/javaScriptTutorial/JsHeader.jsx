import React, { useState, useEffect, useRef, useContext } from "react";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { ThemeContext } from "../../../contexts/ThemeContext";
// import { useNavigate } from "react-router-dom";

const JsHeader = () => {
  const { darkMode } = useContext(ThemeContext);
  // const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1); // for keyboard navigation
  const dropdownRef = useRef(null);

  const topics = [
    "Introduction",
    "Variables",
    "Data Types",
    "Type Conversion",
    "Operators",
    "Comparison",
    "Memory Allocation",
    "String",
    "Number",
    "Math Library",
    "Date & Time",
    "Array",
    "Object Overview",
    "Object",
    "Functions",
    "Recursion",
    "Scope",
    "IIFE",
    "Code Execution Context",
    "Conditional Statements",
    "Loops",
    "Higher Order Function",
    "DOM Basic",
    "DOM Manipulation",
    "Event Basic",
    "Inline Events",
    "Function Events",
    "AddEventListener",
    "Event Object",
    "Synchronous & Asynchronous",
    "SetTimeout & SetInterval",
    "CallBack Hell",
    "Promises",
    "Async/Await",
    "API",
    "Error Handling",
    "ES6 Features",
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase().trim();
      const matchingTopic = topics.find(topic =>
        topic.toLowerCase().includes(query)
      );
      if (matchingTopic) {
        window.location.hash = matchingTopic.toLowerCase().replace(/ /g, "-");
        // navigate(`/js#${matchingTopic.toLowerCase().replace(/ /g, "-")}`);
        setSearchQuery("");
      } else {
        alert(`No topic found matching "${searchQuery}". Please try a different search term.`);
      }
    }
  };

  const handleKeyDown = (e) => {
    if (!isDropdownOpen) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % topics.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) =>
          prev <= 0 ? topics.length - 1 : prev - 1
        );
        break;
      case "Enter":
        if (activeIndex >= 0) {
          const topic = topics[activeIndex];
          window.location.hash = topic.toLowerCase().replace(/ /g, "-");
          setIsDropdownOpen(false);
        }
        break;
      case "Escape":
        setIsDropdownOpen(false);
        break;
      default:
        break;
    }
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
    <header
      onKeyDown={handleKeyDown}
      tabIndex="0"
      className={`shadow-lg sticky top-0 z-50 focus:outline-none ${darkMode ? 'bg-gray-900 text-gray-200' : 'bg-white text-[#1a5276]'}`}
    >
      <div className="w-full flex items-center justify-between px-5 py-4">
        {/* LOGO */}
        <h1 className="text-2xl sm:text-3xl font-bold tracking-wide text-[#1a5276]">
          <span className="text-[#FFD700]">JS</span> Documentation
        </h1>

        {/* DESKTOP NAV */}
        <nav className={`hidden md:flex items-center space-x-6 font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          <a href="#home" className="hover:text-[#1a5276] transition">
            Home
          </a>

          {/* DROPDOWN MENU */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center hover:text-[#1a5276] transition focus:outline-none"
            >
              Topics <ChevronDown className="ml-1" size={18} />
            </button>

            {isDropdownOpen && (
              <div className={`absolute top-9 left-0 rounded-md shadow-lg w-56 py-2 z-50 max-h-80 overflow-y-auto ${darkMode ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-300'}`}>
                {topics.map((topic, index) => (
                  <a
                    key={index}
                    href={`#${topic.toLowerCase().replace(/ /g, "-")}`}
                    className={`block px-4 py-2 text-sm transition ${
                      index === activeIndex
                        ? "bg-[#f5f7fa] text-[#1a5276]"
                        : darkMode ? "text-gray-300 hover:bg-gray-600 hover:text-[#1a5276]" : "text-gray-700 hover:bg-[#f5f7fa] hover:text-[#1a5276]"
                    }`}
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    {topic}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#about" className="hover:text-[#1a5276] transition">
            About
          </a>

          {/* SEARCH BAR */}
          <form
            onSubmit={handleSearch}
            className={`flex items-center px-3 py-1 rounded-full border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-300'}`}
          >
            <input
              type="text"
              placeholder="Search topic..."
              className={`bg-transparent outline-none px-2 w-40 ${darkMode ? 'text-gray-200 placeholder:text-gray-400' : 'text-gray-700 placeholder:text-gray-500'}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="hover:text-[#1a5276]">
              <Search size={18} />
            </button>
          </form>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-[#1a5276] hover:text-[#FFD700]"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* MOBILE NAV MENU */}
      {isMenuOpen && (
        <div className={`md:hidden border-t text-center py-4 space-y-3 ${darkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-300'}`}>
          <a href="#home" className={`block hover:text-[#1a5276] ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Home
          </a>

          {/* DROPDOWN IN MOBILE */}
          <div>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className={`flex justify-center items-center w-full hover:text-[#1a5276] transition focus:outline-none ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
            >
              Topics <ChevronDown className="ml-1" size={18} />
            </button>

            {isDropdownOpen && (
              <div className={`mt-2 rounded-md mx-8 max-h-60 overflow-y-auto ${darkMode ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-300'}`}>
                {topics.map((topic, index) => (
                  <a
                    key={index}
                    href={`#${topic.toLowerCase().replace(/ /g, "-")}`}
                    className={`block px-4 py-2 transition ${
                      index === activeIndex
                        ? "bg-[#f5f7fa] text-[#1a5276]"
                        : darkMode ? "text-gray-300 hover:bg-gray-600 hover:text-[#1a5276]" : "text-gray-700 hover:bg-[#f5f7fa] hover:text-[#1a5276]"
                    }`}
                    onClick={() => {
                      setIsDropdownOpen(false);
                      setIsMenuOpen(false);
                    }}
                  >
                    {topic}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#about" className={`block hover:text-[#1a5276] ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            About
          </a>

          {/* SEARCH INPUT */}
          <form
            onSubmit={handleSearch}
            className="flex items-center justify-center mt-3 space-x-2"
          >
            <input
              type="text"
              placeholder="Search topic..."
              className={`rounded-full px-3 py-1 w-48 outline-none ${darkMode ? 'bg-gray-700 text-gray-200 border border-gray-600 placeholder:text-gray-400' : 'bg-gray-100 text-gray-700 border border-gray-300 placeholder:text-gray-500'}`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="hover:text-[#1a5276]">
              <Search size={18} />
            </button>
          </form>
        </div>
      )}
    </header>
    </>
  );
};

export default JsHeader;
