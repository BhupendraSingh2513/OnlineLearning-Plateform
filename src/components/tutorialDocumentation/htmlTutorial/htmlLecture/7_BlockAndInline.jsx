import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const BlockAndInline = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300 
      ${darkMode ? "bg-[#0f172a] text-gray-200" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300
        ${darkMode ? "bg-[#1e293b] border-[#38bdf8]" : "bg-white border-[#1a5276]"}`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🧱 HTML — Block & Inline Elements
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In HTML, every element is either a{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            block-level
          </strong>{" "}
          element or an{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            inline
          </strong>{" "}
          element.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* Block Elements Section */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Block-Level Elements
        </h2>

        <p className="text-lg mb-4">
          A <strong>block-level element</strong> always starts on a new line and
          takes up full width.
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>They occupy the entire width.</li>
          <li>They stack vertically.</li>
          <li>
            Examples:{" "}
            {[
              "&lt;div&gt;",
              "&lt;p&gt;",
              "&lt;h1&gt;-&lt;h6&gt;",
              "&lt;ul&gt;",
              "&lt;section&gt;",
            ].map((el, idx) => (
              <code
                key={idx}
                className={`px-1.5 py-0.5 rounded mx-1
                ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"}`}
              >
                {el}
              </code>
            ))}
          </li>
        </ul>

        <h3 className="text-xl font-semibold mb-3">🧩 Example:</h3>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<div>This is a block element (div)</div>
<p>This is a paragraph block</p>
<h2>This is a heading block</h2>`}
        </pre>

        <div
          className={`p-5 mb-6 rounded-lg border 
          ${darkMode ? "bg-[#0f172a] border-[#38bdf8]" : "bg-[#eef5ff] border-[#1a5276]"}`}
        >
          <div className="bg-blue-500 text-white p-3 mb-2 rounded">
            Block 1: DIV
          </div>
          <div className="bg-green-500 text-white p-3 mb-2 rounded">
            Block 2: P
          </div>
          <div className="bg-purple-500 text-white p-3 rounded">
            Block 3: H2
          </div>
        </div>

        <p className="text-lg mb-8">
          Block elements appear on their own line and span full width.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* Inline Elements Section */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Inline Elements
        </h2>

        <p className="text-lg mb-4">
          An <strong>inline element</strong> only occupies the necessary width.
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>They appear side by side.</li>
          <li>Do not create line breaks.</li>
          <li>
            Examples:{" "}
            {["&lt;span&gt;", "&lt;a&gt;", "&lt;img&gt;", "&lt;strong&gt;", "&lt;em&gt;"].map(
              (el, idx) => (
                <code
                  key={idx}
                  className={`px-1.5 py-0.5 rounded mx-1 
                  ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"}`}
                >
                  {el}
                </code>
              )
            )}
          </li>
        </ul>

        <h3 className="text-xl font-semibold mb-3">🧩 Example:</h3>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<p>
  Inline elements like <a href="#">links</a>,
  <span>spans</span> and <strong>bold text</strong> stay in the same line.
</p>`}
        </pre>

        <div
          className={`p-5 mb-6 rounded-lg border 
          ${darkMode ? "bg-[#0f172a] border-[#38bdf8]" : "bg-[#eef5ff] border-[#1a5276]"}`}
        >
          <p>
            <a
              href="#"
              className={`${darkMode ? "text-blue-300" : "text-blue-600"} underline`}
            >
              Inline Link
            </a>{" "}
            <span className="bg-yellow-300 px-2 rounded">Inline Span</span>{" "}
            <strong className={`${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}>
              Inline Strong
            </strong>
          </p>
        </div>

        <p className="text-lg mb-8">
          Inline elements flow with text and don't force new lines.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* Comparison Table */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📊 Comparison Table
        </h2>

        <table
          className={`w-full border-collapse border text-center text-sm sm:text-base mb-8
          ${darkMode ? "border-gray-600 text-gray-200" : "border-gray-300"}`}
        >
          <thead
            className={`${
              darkMode ? "bg-[#38bdf8] text-black" : "bg-[#1a5276] text-white"
            }`}
          >
            <tr>
              <th className="border p-2">Property</th>
              <th className="border p-2">Block Element</th>
              <th className="border p-2">Inline Element</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Starts on new line", "✅ Yes", "❌ No"],
              ["Takes full width", "✅ Yes", "❌ No"],
              ["Can contain elements", "✅ Yes", "⚠️ Limited"],
              ["Examples", "<div>, <p>, <h1>", "<span>, <a>, <img>"],
            ].map((row, idx) => (
              <tr key={idx}>
                {row.map((col, cidx) => (
                  <td key={cidx} className="border p-2">
                    {col}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <hr className="border-gray-500 my-8" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Block elements create large layout sections.</li>
          <li>Inline elements flow within text.</li>
          <li>Both are essential for proper page structure.</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-10">
          <p>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default BlockAndInline;
