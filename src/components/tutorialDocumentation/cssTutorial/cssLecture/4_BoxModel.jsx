import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const BoxModel = () => {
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
            : "bg-white border-[#1a5276] text-[#222]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 transition-colors ${
            darkMode ? "text-[#3b82f6]" : "text-[#1a5276]"
          }`}
        >
          📦 CSS Box Model — Margin, Padding, Border & Inspect with DevTools
        </h1>

        <p className="text-lg mb-4">
          Every element in CSS is treated as a <strong>box</strong>. The{" "}
          <strong>Box Model</strong> defines how these boxes are spaced and sized on the web page.
        </p>

        <div
          className={`p-4 rounded-lg mb-4 transition-colors ${
            darkMode ? "bg-yellow-500/20 text-yellow-300" : "bg-yellow-100 text-[#0d47a1]"
          }`}
        >
          <p className="font-semibold">
            The box model consists of: <strong>Content → Padding → Border → Margin</strong>
          </p>
        </div>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Diagram */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#60a5fa]" : "text-[#0d47a1]"
          }`}
        >
          🔹 Understanding the Box Model
        </h2>

        <div className="relative bg-yellow-100 dark:bg-yellow-600/20 p-8 border-4 border-green-600 dark:border-green-400 mb-6">
          <div className="bg-green-200 dark:bg-green-700 border-4 border-blue-600 dark:border-blue-400 p-6">
            <div className="bg-blue-200 dark:bg-blue-800 border-4 border-pink-500 dark:border-pink-400 p-4 text-center font-semibold">
              Content Area
            </div>
          </div>
        </div>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>Content:</strong> The actual text or image inside the box.</li>
          <li><strong>Padding:</strong> Space between content and border.</li>
          <li><strong>Border:</strong> Surrounds padding & content.</li>
          <li><strong>Margin:</strong> Space outside the border.</li>
        </ul>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Code Block */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#60a5fa]" : "text-[#0d47a1]"
          }`}
        >
          🔹 CSS Example
        </h2>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto transition-colors ${
            darkMode
              ? "bg-[#0f172a] text-pink-400"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >{`div {
  width: 200px;
  height: 100px;
  background-color: lightblue;
  padding: 20px;
  border: 5px solid navy;
  margin: 30px;
}`}</pre>

        {/* Box Example */}
        <div
          className={`border p-6 mb-6 transition-colors ${
            darkMode ? "border-gray-600 bg-[#1e293b]" : "border-gray-300 bg-gray-50"
          }`}
        >
          <div
            style={{
              backgroundColor: darkMode ? "#38bdf8" : "lightblue",
              padding: "20px",
              border: "5px solid navy",
              margin: "20px auto",
              width: "200px",
              height: "100px",
            }}
          >
            <p className="text-center text-[#1a5276] font-semibold">Box Example</p>
          </div>
        </div>

        {/* More sections below (margin, padding, border, devtools, table, footer) */}
        {/* Same darkMode style logic applied to each block */}
        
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

export default BoxModel;
