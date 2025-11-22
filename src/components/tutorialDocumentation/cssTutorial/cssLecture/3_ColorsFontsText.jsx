import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const ColorsFontsText = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-200" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode
            ? "bg-gray-800 border-blue-400"
            : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 transition-all duration-300 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          🎨 CSS Colors, Fonts & Text Styling
        </h1>

        <p className="text-lg mb-4">
          In this lesson, we’ll explore how to style text, apply fonts, and use
          different color systems in CSS to make your webpage visually appealing.
        </p>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* COLORS SECTION */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          🔹 CSS Color Systems
        </h2>

        <p className="text-lg mb-4">
          CSS allows you to define colors using several systems:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>Color Name:</strong> <code>red</code>, <code>blue</code></li>
          <li><strong>HEX Code:</strong> <code>#ff5733</code></li>
          <li><strong>RGB:</strong> <code>rgb(255, 87, 51)</code></li>
          <li><strong>RGBA (Transparency):</strong> <code>rgba(255, 87, 51, 0.5)</code></li>
          <li><strong>HSL:</strong> <code>hsl(9, 100%, 60%)</code></li>
        </ul>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto transition-all duration-300 ${
            darkMode ? "bg-gray-700 text-pink-300" : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`/* Examples of color systems */
h1 {
  color: red;
}
p {
  color: #1a5276;
}
h2 {
  color: rgb(255, 0, 0);
}
div {
  background-color: rgba(255, 0, 0, 0.2);
}`}
        </pre>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 text-center rounded-lg" style={{ backgroundColor: "#ff5733", color: "white" }}>#ff5733</div>
          <div className="p-4 text-center rounded-lg" style={{ backgroundColor: "rgb(60,179,113)", color: "white" }}>
            rgb(60,179,113)
          </div>
          <div className="p-4 text-center rounded-lg" style={{ backgroundColor: "hsl(200,80%,50%)", color: "white" }}>
            hsl(200,80%,50%)
          </div>
        </div>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* FONTS SECTION */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          🔹 CSS Fonts and Google Fonts
        </h2>

        <p className="text-lg mb-4">
          You can style text using the <strong>font-family</strong> property.
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto transition-all duration-300 ${
            darkMode ? "bg-gray-700 text-pink-300" : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Poppins&display=swap" rel="stylesheet">

body {
  font-family: 'Poppins', sans-serif;
}`}
        </pre>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-gray-600 rounded-lg" style={{ fontFamily: "serif" }}>
            Serif Font Example
          </div>
          <div className="p-4 bg-gray-600 rounded-lg" style={{ fontFamily: "sans-serif" }}>
            Sans-serif Font Example
          </div>
          <div className="p-4 bg-gray-600 rounded-lg" style={{ fontFamily: "monospace" }}>
            Monospace Font Example
          </div>
        </div>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* TEXT STYLING SECTION */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          🔹 Text Properties and Spacing
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto ${
            darkMode ? "bg-gray-700 text-pink-300" : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`h1 {
  text-align: center;
  font-size: 30px;
  letter-spacing: 2px;
  word-spacing: 5px;
  line-height: 1.8;
}`}
        </pre>

        <div
          className={`p-6 rounded-lg mb-6 ${
            darkMode ? "bg-gray-700 text-blue-300" : "bg-blue-50 text-blue-700"
          }`}
        >
          Example: Text with proper spacing and readability.
        </div>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Summary Table */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-400" : "text-[#0d47a1]"
          }`}
        >
          📋 Summary — Colors, Fonts & Text
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 transition-all duration-300 ${
            darkMode ? "border-gray-600" : "border-gray-300"
          }`}
        >
          <thead className={`${darkMode ? "bg-blue-900 text-white" : "bg-[#1a5276] text-white"}`}>
            <tr>
              <th className="border p-2">Property</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">color</td>
              <td className="border p-2">Text color</td>
              <td className="border p-2">color: red;</td>
            </tr>
            <tr>
              <td className="border p-2">font-family</td>
              <td className="border p-2">Font type</td>
              <td className="border p-2">font-family: sans-serif;</td>
            </tr>
            <tr>
              <td className="border p-2">line-height</td>
              <td className="border p-2">Line spacing</td>
              <td className="border p-2">line-height: 1.6;</td>
            </tr>
          </tbody>
        </table>

        {/* Footer */}
        <footer className="text-center text-sm mt-10 text-gray-500">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ColorsFontsText;
