import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const PseudoClassesElements = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-colors duration-300
      ${darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-colors duration-300
        ${darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"}`}
      >

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-8">
          ✨ CSS Pseudo-classes & Pseudo-elements — hover, before, after
        </h1>

        <p className="text-lg mb-4">
          Pseudo-classes & Pseudo-elements allow you to style elements in special states
          (like hover) or create virtual elements (like before/after).
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Section 1: Pseudo-classes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Pseudo-classes (State-based Styling)
        </h2>

        <p className="text-lg mb-4">
          Pseudo-classes apply styles when an element is in a <strong>specific state</strong> such as:
        </p>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li><strong>:hover</strong> — when the mouse is over an element</li>
          <li><strong>:active</strong> — when element is clicked</li>
          <li><strong>:focus</strong> — when input is focused</li>
          <li><strong>:visited</strong> — visited links</li>
        </ul>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">Example:</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`button {
  background-color: #4e73df;
  color: white;
  padding: 12px 20px;
  border-radius: 6px;
}

/* Hover */
button:hover {
  background-color: #2e59d9;
}

/* Active state */
button:active {
  background-color: #1c3faa;
}

/* Focus state */
input:focus {
  border: 2px solid #4e73df;
}`}
        </pre>

        {/* Live Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <button className="px-5 py-3 rounded-lg bg-[#4e73df] text-white font-semibold hover:bg-[#2e59d9] active:bg-[#1c3faa]">
            Hover / Active Button
          </button>

          <input
            placeholder="Click to focus"
            className="px-4 py-2 border border-gray-400 rounded focus:border-[#4e73df] outline-none"
          />
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Section 2: Pseudo-elements */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Pseudo-elements (Virtual Elements)
        </h2>

        <p className="text-lg mb-4">
          Pseudo-elements create <strong>elements that do not exist in HTML</strong>, but can be styled using CSS.
        </p>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li><strong>::before</strong> — adds content before an element</li>
          <li><strong>::after</strong> — adds content after an element</li>
          <li><strong>::first-letter</strong> — styles first letter</li>
          <li><strong>::first-line</strong> — styles first line</li>
        </ul>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">Example:</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`h2::before {
  content: "🔥 ";
  color: orange;
}

h2::after {
  content: " ✨";
  color: gold;
}

p::first-letter {
  font-size: 30px;
  font-weight: bold;
  color: #4e73df;
}`}
        </pre>

        {/* Live Examples */}
        <div className="bg-gray-50 p-6 border rounded-lg mb-10">
          <h2 className="relative text-2xl font-semibold before:content-['🔥'] before:text-orange-500 before:mr-1 after:content-['✨'] after:text-yellow-400">
            This is a heading
          </h2>

          <p className="mt-4 text-lg first-letter:text-4xl first-letter:font-bold first-letter:text-[#4e73df]">
            CSS pseudo-elements allow you to decorate content without modifying HTML.
            They are great for icons, highlights, and design patterns.
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Box Demo */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 ::before & ::after Box Example
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`.box {
  position: relative;
  padding: 20px;
  background: #4e73df;
  color: white;
  border-radius: 8px;
}

.box::before {
  content: "";
  position: absolute;
  top: -10px;
  left: 10px;
  width: 20px;
  height: 20px;
  background: #1c3faa;
  border-radius: 4px;
}

.box::after {
  content: "NEW";
  position: absolute;
  top: -12px;
  right: 15px;
  background: #f6c23e;
  color: black;
  padding: 2px 8px;
  font-size: 12px;
  border-radius: 4px;
}`}
        </pre>

        <div className="relative bg-[#4e73df] text-white p-6 rounded-lg mb-10 before:content-[''] before:absolute before:-top-3 before:left-4 before:w-5 before:h-5 before:bg-[#1c3faa] before:rounded-md after:content-['NEW'] after:absolute after:-top-4 after:right-4 after:bg-[#f6c23e] after:text-black after:px-2 after:py-0.5 after:text-xs after:rounded">
          This is a box with ::before and ::after decorations.
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary — Pseudo-classes & Pseudo-elements
        </h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li><strong>Pseudo-classes</strong> style <strong>element states</strong> (:hover, :active, :focus)</li>
          <li><strong>Pseudo-elements</strong> create <strong>virtual content</strong> (::before, ::after)</li>
          <li><code>::before</code> & <code>::after</code> require <strong>content</strong></li>
          <li>Perfect for UI design effects</li>
          <li>No extra HTML needed — cleaner code</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> December 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default PseudoClassesElements;
