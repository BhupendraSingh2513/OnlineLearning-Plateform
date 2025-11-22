import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const DisplayAndUnits = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-colors duration-300 ${
        darkMode ? "bg-[#111827] text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-colors duration-300 ${
          darkMode
            ? "bg-[#1f2937] border-[#3b82f6] text-gray-200"
            : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 transition-colors ${
            darkMode ? "text-[#3b82f6]" : "text-[#1a5276]"
          }`}
        >
          🧩 CSS Display & Units — px, %, em, rem, vh, vw, Block vs Inline
        </h1>

        <p className="text-lg mb-4">
          CSS <strong>Display</strong> property defines how an element is displayed, while{" "}
          <strong>Units</strong> define sizing and responsiveness.
        </p>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Display Section */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#60a5fa]" : "text-[#0d47a1]"
          }`}
        >
          🔹 CSS Display Property
        </h2>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto transition-colors ${
            darkMode ? "bg-[#0f172a] text-pink-400" : "bg-gray-100 text-[#d63384]"
          }`}
        >{`/* Common display values */
display: block;
display: inline;
display: inline-block;`}</pre>

        {/* Block & Inline Examples */}
        <div className="mb-6">
          <h3
            className={`text-xl font-semibold mb-3 transition-colors ${
              darkMode ? "text-[#60a5fa]" : "text-[#0d47a1]"
            }`}
          >
            Example:
          </h3>

          <div className="mb-4">
            <p className="text-lg font-semibold mb-1">Block Elements:</p>
            <div className="bg-blue-500/70 dark:bg-blue-600 p-4 mb-2 rounded">
              Div 1 (block)
            </div>
            <div className="bg-blue-500 dark:bg-blue-700 p-4 mb-2 rounded">
              Div 2 (block)
            </div>
          </div>

          <div className="mb-4">
            <p className="text-lg font-semibold mb-1">Inline Elements:</p>
            <div className="bg-yellow-200/60 dark:bg-yellow-500/20 p-3 rounded">
              <span className="bg-yellow-400 dark:bg-yellow-500 px-3 py-1">Span 1</span>{" "}
              <span className="bg-yellow-500 dark:bg-yellow-600 px-3 py-1">Span 2</span>{" "}
              <span className="bg-yellow-600 dark:bg-yellow-700 px-3 py-1">Span 3</span>
            </div>
          </div>

          <div>
            <p className="text-lg font-semibold mb-1">Inline-block Elements:</p>
            <div className="bg-green-200/60 dark:bg-green-600/20 p-3 rounded">
              <span className="bg-green-400 inline-block w-24 h-10 text-center leading-10 rounded-md mx-1">
                Box 1
              </span>
              <span className="bg-green-500 inline-block w-24 h-10 text-center leading-10 rounded-md mx-1">
                Box 2
              </span>
              <span className="bg-green-600 inline-block w-24 h-10 text-center leading-10 rounded-md mx-1">
                Box 3
              </span>
            </div>
          </div>
        </div>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Units Section */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#60a5fa]" : "text-[#0d47a1]"
          }`}
        >
          🔹 CSS Units
        </h2>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto ${
            darkMode ? "bg-[#0f172a] text-pink-400" : "bg-gray-100 text-[#d63384]"
          }`}
        >{`/* Examples */
font-size: 24px;
width: 50%;
font-size: 1.5em;
font-size: 2rem;
height: 100vh;`}</pre>

        {/* Live Demo */}
        <div
          className={`p-6 rounded-lg mb-6 ${
            darkMode ? "bg-[#1e293b]" : "bg-gray-50"
          }`}
        >
          <div className="bg-blue-500 text-white p-4 mb-4 w-[200px] text-center rounded">
            200px Width
          </div>
          <div className="bg-blue-600 text-white p-4 mb-4 w-1/2 text-center rounded">
            50% Width
          </div>
          <div className="bg-green-600 text-white p-4 mb-4 text-center rounded" style={{ fontSize: "1.5em" }}>
            1.5em Font Size
          </div>
        </div>

        {/* Units Table */}
        <table
          className={`w-full border-collapse text-center mb-8 transition-colors ${
            darkMode
              ? "border-gray-600 bg-[#111827]"
              : "border border-gray-300"
          }`}
        >
          <thead className={darkMode ? "bg-[#3b82f6]" : "bg-[#1a5276] text-white"}>
            <tr>
              <th className="p-2 border">Unit</th>
              <th className="p-2 border">Type</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Example</th>
            </tr>
          </thead>
        </table>

        {/* DevTools */}
        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#60a5fa]" : "text-[#0d47a1]"
          }`}
        >
          🔍 Inspect with DevTools
        </h2>

        <div
          className={`text-center p-4 rounded-lg ${
            darkMode ? "bg-gray-700 text-gray-200" : "bg-gray-100 text-gray-700"
          }`}
        >
          💡 Try changing <code>display</code> live in DevTools to see how layout changes!
        </div>

        {/* Footer */}
        <footer className="text-center text-sm mt-10">
          <p>
            <strong className={darkMode ? "text-blue-400" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
            <strong className={darkMode ? "text-blue-400" : "text-blue-600"}>
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default DisplayAndUnits;
