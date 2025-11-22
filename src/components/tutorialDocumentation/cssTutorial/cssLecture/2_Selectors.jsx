import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Selectors = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all ${
          darkMode
            ? "bg-gray-800 border-blue-400"
            : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-400" : "text-[#1a5276]"
          }`}
        >
          🎯 CSS Selectors
        </h1>

        <p className="text-lg mb-4">
          <strong className="text-blue-400">CSS Selectors:-</strong>
          <strong> Selectors</strong> are used to target HTML elements you want to style.
        </p>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Syntax Section */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          Syntax
        </h2>

        <p className="text-lg mb-4">
          A CSS rule is made up of a <strong>selector</strong> and a <strong>declaration block</strong>.
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto ${
            darkMode ? "bg-gray-700 text-pink-300" : "bg-gray-100 text-[#d63384]"
          }`}
        >{`selector {
  property: value;
}`}</pre>

        <div
          className={`rounded-lg p-4 mb-6 ${
            darkMode ? "bg-blue-900 text-blue-200" : "bg-blue-50 text-blue-700"
          }`}
        >
          <p>Example:</p>
          <pre className="mt-2">{`p {
  color: red;
  font-size: 20px;
}`}</pre>
        </div>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Element Selector */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          1️⃣ Element Selector
        </h2>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto ${
            darkMode ? "bg-gray-700 text-pink-300" : "bg-gray-100 text-[#d63384]"
          }`}
        >{`p {
  color: green;
  font-size: 18px;
}`}</pre>

        <div
          className={`rounded-lg p-4 mb-6 border ${
            darkMode ? "border-gray-600" : "border-gray-300"
          }`}
        >
          <p className="text-green-500 text-lg">
            Example Output: This is an <strong>element selector</strong>.
          </p>
        </div>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Class Selector */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          2️⃣ Class Selector
        </h2>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto ${
            darkMode ? "bg-gray-700 text-pink-300" : "bg-gray-100 text-[#d63384]"
          }`}
        >{`.highlight {
  color: white;
  background-color: purple;
  padding: 5px;
}`}</pre>

        <div
          className={`rounded-lg p-4 mb-6 border ${
            darkMode ? "border-gray-600" : "border-gray-300"
          }`}
        >
          <p className="text-white bg-purple-600 px-3 py-1 rounded inline-block">
            Class Selector Applied ✔
          </p>
        </div>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* ID Selector */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          3️⃣ ID Selector
        </h2>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto ${
            darkMode ? "bg-gray-700 text-pink-300" : "bg-gray-100 text-[#d63384]"
          }`}
        >{`#special {
  color: blue;
  background-color: lightyellow;
  font-weight: bold;
}`}</pre>

        <div
          className={`rounded-lg p-4 mb-6 border ${
            darkMode ? "border-gray-600" : "border-gray-300"
          }`}
        >
          <p className="text-blue-500 bg-yellow-200 px-3 py-1 rounded inline-block">
            ID Selector Applied ✔
          </p>
        </div>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Summary Table */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          📋 Selector Summary
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 ${
            darkMode ? "border-gray-600" : "border-gray-300"
          }`}
        >
          <thead className={`${darkMode ? "bg-blue-900" : "bg-[#1a5276]"} text-white`}>
            <tr>
              <th className="border p-2">Selector Type</th>
              <th className="border p-2">Symbol</th>
              <th className="border p-2">Example</th>
              <th className="border p-2">Targets</th>
            </tr>
          </thead>
          <tbody className={darkMode ? "border-gray-600" : ""}>
            <tr>
              <td className="border p-2">Element</td>
              <td className="border p-2">None</td>
              <td className="border p-2">p {`{ color: green; }`}</td>
              <td className="border p-2">All &lt;p&gt; tags</td>
            </tr>
            <tr>
              <td className="border p-2">Class</td>
              <td className="border p-2">.</td>
              <td className="border p-2">.highlight {`{...}`}</td>
              <td className="border p-2">Elements with class name</td>
            </tr>
            <tr>
              <td className="border p-2">ID</td>
              <td className="border p-2">#</td>
              <td className="border p-2">#special {`{...}`}</td>
              <td className="border p-2">Unique element ID</td>
            </tr>
          </tbody>
        </table>

        {/* Footer */}
        <footer className={`text-center text-sm mt-10 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
          <p>
            <strong className="text-blue-400">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-400">Upload Date:</strong> November 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default Selectors;
