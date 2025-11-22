import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Introduction = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 ${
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
          🎨 Introduction to CSS (Cascading Style Sheets)
        </h1>

        <p className="text-lg mb-4">
          <strong className="text-blue-600">CSS (Cascading Style Sheets)</strong> is a language used to describe the
          <strong> appearance and layout </strong> of HTML elements on a webpage.
          It controls how your web pages look — including <strong>colors, fonts, spacing, and positioning</strong>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* What is CSS */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 What is CSS?
        </h2>
        <p className="text-lg mb-4">
          CSS is used to style and design web pages.
          With CSS, you can make your website more attractive by changing text color, background color, layouts, and much more.
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto ${
            darkMode
              ? "bg-gray-700 text-pink-300"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >{`/* Example: Basic CSS */
body {
  background-color: lightblue;
}

h1 {
  color: darkblue;
  text-align: center;
}`}</pre>

        <hr className="border-gray-300 my-8" />

        {/* How to Link CSS */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 How to Link CSS to HTML
        </h2>
        <p className="text-lg mb-4">
          You can add CSS to your HTML in three ways:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>Inline CSS:</strong> CSS written inside an HTML tag using the{" "}
            <code>style</code> attribute.
          </li>
          <li>
            <strong>Internal CSS:</strong> CSS written inside the{" "}
            <code>&lt;style&gt;</code> tag within the HTML file.
          </li>
          <li>
            <strong>External CSS:</strong> CSS written in a separate <code>.css</code> file and linked to HTML.
          </li>
        </ul>

        <h3
          className={`text-xl font-semibold mb-2 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          ✅ Example 1: Inline CSS
        </h3>
        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto ${
            darkMode
              ? "bg-gray-700 text-pink-300"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >{`<h1 style="color: green; text-align: center;">Welcome to CSS</h1>`}</pre>

        {/* --- The rest content stays same except theme classes applied similarly --- */}

        {/* Summary Table */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          📋 CSS Summary
        </h2>
        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 ${
            darkMode ? "border-gray-600" : "border-gray-300"
          }`}
        >
          <thead className={`${darkMode ? "bg-blue-900" : "bg-[#1a5276]"} text-white`}>
            <tr>
              <th className="border p-2">Property</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody className={darkMode ? "border-gray-600" : ""}>
            <tr>
              <td className="border p-2">color</td>
              <td className="border p-2">Changes the text color</td>
              <td className="border p-2">color: red;</td>
            </tr>
            <tr>
              <td className="border p-2">background-color</td>
              <td className="border p-2">Changes the background color</td>
              <td className="border p-2">background-color: lightblue;</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;link&gt;</td>
              <td className="border p-2">Links external CSS file</td>
              <td className="border p-2">&lt;link rel="stylesheet" href="style.css"&gt;</td>
            </tr>
          </tbody>
        </table>

        {/* Footer */}
        <footer
          className={`text-center text-sm mt-10 ${
            darkMode ? "text-gray-400" : "text-gray-600"
          }`}
        >
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Introduction;
