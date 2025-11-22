import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const SpecificityAndInheritance = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-[#0d1117] text-gray-200" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode
            ? "bg-[#161b22] border-[#58a6ff]"
            : "bg-white border-[#1a5276]"
        }`}
      >

        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 transition-all ${
            darkMode ? "text-[#58a6ff]" : "text-[#1a5276]"
          }`}
        >
          ⚖️ CSS Specificity & Inheritance — Rule Conflicts, Order & !important
        </h1>

        <p className="text-lg mb-4">
          When multiple CSS rules target the same element, the browser must decide
          <strong> which rule to apply</strong>. This decision is based on
          <strong> specificity, inheritance, and source order</strong>.
        </p>

        <hr className="my-8 border-gray-500" />

        {/* Specificity Section */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-[#79c0ff]" : "text-[#0d47a1]"
          }`}
        >
          🔹 What is CSS Specificity?
        </h2>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto text-[#d63384] ${
            darkMode ? "bg-[#0d1117] border border-gray-700" : "bg-gray-100"
          }`}
        >{`/* Example */
p {
  color: blue;
}
.highlight {
  color: green;
}
#special {
  color: red;
}`}</pre>

        <div
          className={`p-4 rounded-lg mb-6 ${
            darkMode ? "bg-[#20262e]" : "bg-gray-100"
          }`}
        >
          <p className="text-lg">Here, all three rules target the same paragraph:</p>
          <ul className="list-disc list-inside ml-4 text-lg">
            <li><code>p</code> selector → specificity = 1</li>
            <li><code>.highlight</code> selector → specificity = 10</li>
            <li><code>#special</code> selector → specificity = 100</li>
          </ul>
          <p className="font-semibold mt-2 text-green-500">
            ✅ Final color = red (highest specificity)
          </p>
        </div>

        <hr className="my-8 border-gray-500" />

        {/* Specificity Table */}
        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-6 ${
            darkMode ? "border-gray-600" : "border-gray-300"
          }`}
        >
          <thead className={`${darkMode ? "bg-[#1f6feb]" : "bg-[#1a5276]"} text-white`}>
            <tr>
              <th className="border p-2">Selector Type</th>
              <th className="border p-2">Example</th>
              <th className="border p-2">Specificity Score</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border p-2">Universal</td><td className="border p-2">*</td><td className="border p-2">0</td></tr>
            <tr><td className="border p-2">Element</td><td className="border p-2">p, h1</td><td className="border p-2">1</td></tr>
            <tr><td className="border p-2">Class</td><td className="border p-2">.box</td><td className="border p-2">10</td></tr>
            <tr><td className="border p-2">ID</td><td className="border p-2">#header</td><td className="border p-2">100</td></tr>
            <tr><td className="border p-2">Inline Style</td><td className="border p-2">style=""</td><td className="border p-2">1000</td></tr>
            <tr><td className="border p-2">!important</td><td className="border p-2">Overrides All</td><td className="border p-2">∞</td></tr>
          </tbody>
        </table>

        <div
          className={`text-lg p-4 rounded-lg mb-6 ${
            darkMode ? "bg-[#1e2a38] text-blue-300" : "bg-blue-50 text-blue-700"
          }`}
        >
          💡 Tip: Highest specificity wins (unless overridden by <code>!important</code>)
        </div>

        <hr className="my-8 border-gray-500" />

        {/* Summary */}
        <div
          className={`p-4 rounded-lg mb-6 ${
            darkMode ? "bg-gray-800 border border-gray-600" : "bg-gray-100"
          }`}
        >
          <strong>Final Priority Order:</strong>
          <p className="mt-2 font-semibold text-center">
            !important → Inline → ID → Class → Element → Inherited
          </p>
        </div>

        {/* Footer */}
        <footer className="text-center text-sm mt-10">
          <p>
            <strong className={darkMode ? "text-[#58a6ff]" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh
            <br />
            <strong className={darkMode ? "text-[#58a6ff]" : "text-blue-600"}>
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default SpecificityAndInheritance;
