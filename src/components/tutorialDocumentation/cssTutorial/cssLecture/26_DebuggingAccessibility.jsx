import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const DebuggingAccessibility = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 
      ${darkMode ? "bg-[#0f172a] text-gray-200" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 
        ${darkMode ? "bg-[#1e293b] border-[#38bdf8]" : "bg-white border-[#1a5276]"}`}
      >

        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🛠️ Debugging & Accessibility — DevTools, Focus States & ARIA
        </h1>

        <p className="text-lg mb-4">
          Learning how to debug your CSS and make your site accessible is important for building
          professional-quality websites. This lesson covers{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            DevTools debugging, focus states, keyboard navigation,
            and accessibility best practices.
          </strong>
        </p>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* DevTools Intro */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 1. Debugging CSS with DevTools
        </h2>

        <p className="text-lg mb-4">
          Chrome DevTools helps inspect elements, debug CSS issues, and visualize layout problems.
        </p>

        <ol className="list-decimal list-inside ml-4 mb-6 text-lg space-y-2">
          <li>Right-click an element → <strong>Inspect</strong></li>
          <li>Use the <strong>Elements</strong> panel to see applied CSS</li>
          <li>Use the <strong>Computed</strong> tab to view exact box-model values</li>
          <li>Toggle CSS rules on/off using checkboxes</li>
          <li>Use <strong>Layout</strong> panel to debug Flexbox & Grid</li>
        </ol>

        <div
          className={`p-4 mb-6 border-l-4 
          ${darkMode ? "bg-[#0f172a] border-blue-500 text-blue-200" : "bg-blue-50 border-blue-600 text-blue-800"}`}
        >
          <p>💡 Tip: DevTools lets you live-edit CSS and instantly preview changes.</p>
        </div>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Layout Debug */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 2. Debugging Layout — Box Model, Flexbox, Grid
        </h2>

        <p className="text-lg mb-4">
          Use the Layout panel to visualize spacing, alignment, and overflow issues.
        </p>

        <div className={`p-6 rounded-lg mb-8 ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
          <div className="w-40 h-40 bg-blue-200 border-4 border-blue-600 p-6 mx-auto">
            <p className="text-center">Inspect me!</p>
          </div>
        </div>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Blue = padding</li>
          <li>Green = margin</li>
          <li>Yellow = border</li>
        </ul>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Accessibility */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 3. Accessibility Basics (A11Y)
        </h2>

        <p className="text-lg mb-4">
          Accessibility ensures your site works for all users — including keyboard and screen reader users.
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Use semantic HTML (button, nav, header, footer)</li>
          <li>Provide alt text for images</li>
          <li>Ensure proper color contrast</li>
          <li>Use visible focus states</li>
          <li>Support keyboard navigation (TAB, ENTER, SPACE)</li>
        </ul>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Focus States */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 4. Focus States — Keyboard Navigation
        </h2>

        <p className="text-lg mb-4">
          When navigating with the <strong>Tab</strong> key, users must see which element is focused.
        </p>

        <pre
          className={`p-5 rounded-lg overflow-x-auto mb-6 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`button:focus {
  outline: 3px solid #1a5276;
  outline-offset: 4px;
}`}
        </pre>

        <div className="text-center mb-6">
          <button
            className={`px-6 py-3 rounded 
            ${darkMode ? "bg-[#38bdf8] text-black" : "bg-[#1a5276] text-white"}`}
          >
            TAB to Focus Me
          </button>
        </div>

        <p className="text-lg mb-4">
          🔸 Never remove focus outlines without adding an accessible alternative.
        </p>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Contrast */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 5. Color Contrast — WCAG Guidelines
        </h2>

        <p className="text-lg mb-4">
          WCAG minimum contrast ratio:
          <br />• <strong>4.5:1</strong> for normal text  
          <br />• <strong>3:1</strong> for large text
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
          <div className="p-4 rounded bg-[#cccccc] text-gray-700 text-center">
            ❌ Bad Contrast
          </div>
          <div className="p-4 rounded bg-[#1a5276] text-white text-center">
            ✔️ Good Contrast
          </div>
        </div>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* ARIA */}
        <h2
          className={`text-2xl font-semibold mb-4 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 6. ARIA (Accessible Rich Internet Applications)
        </h2>

        <p className="text-lg mb-4">
          ARIA adds accessibility metadata for screen readers.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<button aria-label="Open menu">☰</button>

<div role="alert">
  Form submission failed!
</div>`}
        </pre>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Forms */}
        <h2
          className={`text-2xl font-semibold mb-4 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 7. Accessible Forms
        </h2>

        <p className="text-lg mb-4">
          Always connect <code>label</code> + <code>input</code> using <strong>htmlFor</strong> and <strong>id</strong>.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<label for="email">Email Address</label>
<input id="email" type="email" />`}
        </pre>

        <div className={`p-6 rounded-lg mb-10 ${darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
          <label
            htmlFor="email"
            className={`block font-semibold mb-2 
            ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}
          >
            Email Address
          </label>

          <input
            id="email"
            type="email"
            className={`border p-2 w-full rounded 
            ${darkMode ? "bg-[#1e293b] border-gray-600 text-gray-200" : "bg-white border-gray-300 text-gray-800"} 
            focus:outline-none focus:outline-blue-500`}
            placeholder="email@example.com"
          />
        </div>

        <hr className={`my-8 ${darkMode ? "border-gray-600" : "border-gray-300"}`} />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-4 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📋 Summary — Debugging & Accessibility
        </h2>

        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li>Use DevTools to debug layout and CSS issues</li>
          <li>Visualize spacing using box-model tools</li>
          <li>Ensure visible, accessible focus styles</li>
          <li>Follow WCAG color contrast rules</li>
          <li>Use ARIA roles and labels properly</li>
          <li>Make forms accessible for all users</li>
        </ul>

        {/* Footer */}
        <footer
          className={`text-center text-sm mt-10 
          ${darkMode ? "text-gray-400" : "text-gray-600"}`}
        >
          <p>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Author:
            </strong> Bhupendra Singh <br />
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Upload Date:
            </strong> November 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default DebuggingAccessibility;
