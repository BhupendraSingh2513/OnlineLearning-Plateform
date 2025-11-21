import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const AccessibilityAndARIA = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300 
      ${darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300 
        ${darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"}`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 transition-all 
          ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}
        >
          ♿ HTML — Accessibility & ARIA
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          <strong className="text-blue-600">Accessibility</strong> in web
          development ensures that websites are usable by everyone — including
          people with disabilities.
        </p>

        <p className="text-lg mb-6">
          <strong className="text-blue-600">ARIA</strong> adds extra semantic
          information to elements, especially when native HTML is not enough.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Why Accessibility */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🌍 Why Accessibility Matters
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Ensures equal access for all users.</li>
          <li>Improves user experience.</li>
          <li>Supports assistive technologies.</li>
          <li>Enhances SEO.</li>
          <li>Required by WCAG / ADA.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* What is ARIA */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 What is ARIA?
        </h2>

        <p className="text-lg mb-4">
          ARIA stands for{" "}
          <strong className="text-blue-600">Accessible Rich Internet Applications</strong>.
        </p>

        <p className="text-lg mb-6">
          ARIA helps assistive technologies understand an element’s{" "}
          <strong>role</strong>, <strong>state</strong>, and{" "}
          <strong>properties</strong>.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Common ARIA Attributes */}
        <h2
          className={`text-2xl font-semibold mb-3
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🧩 Common ARIA Attributes
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 
          ${darkMode ? "border border-gray-700" : "border border-gray-300"}`}
        >
          <thead className={`${darkMode ? "bg-blue-600 text-white" : "bg-[#1a5276] text-white"}`}>
            <tr>
              <th className="border p-2">Attribute</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2">aria-label</td>
              <td className="border p-2">Provides custom label text</td>
              <td className="border p-2">&lt;button aria-label="Close"&gt;</td>
            </tr>

            <tr>
              <td className="border p-2">aria-hidden</td>
              <td className="border p-2">Hides element from screen readers</td>
              <td className="border p-2">&lt;span aria-hidden="true"&gt;★&lt;/span&gt;</td>
            </tr>

            <tr>
              <td className="border p-2">aria-live</td>
              <td className="border p-2">Announces dynamic updates</td>
              <td className="border p-2">&lt;div aria-live="polite"&gt;</td>
            </tr>

            <tr>
              <td className="border p-2">role</td>
              <td className="border p-2">Defines custom element behavior</td>
              <td className="border p-2">&lt;div role="alert"&gt;</td>
            </tr>

            <tr>
              <td className="border p-2">aria-expanded</td>
              <td className="border p-2">Shows expanded/collapsed status</td>
              <td className="border p-2">&lt;button aria-expanded="false"&gt;</td>
            </tr>
          </tbody>
        </table>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example */}
        <h2
          className={`text-2xl font-semibold mb-3
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          💬 Example: Accessible Button & Alert
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<!-- Button with custom label -->
<button aria-label="Open Navigation Menu">☰</button>

<!-- Hidden decorative icon -->
<span aria-hidden="true">★</span>

<!-- Live region -->
<div aria-live="polite" role="status">
  Form submitted successfully!
</div>`}
        </pre>

        {/* Live Demo */}
        <div
          className={`p-6 rounded-lg mb-8 text-center space-y-3 transition-all
          ${darkMode ? "bg-gray-800 border border-gray-600" : "bg-[#eef5ff] border-[#1a5276]"}`}
        >
          <button
            aria-label="Open Navigation Menu"
            className={`px-6 py-2 rounded-md font-semibold transition-colors 
            ${darkMode ? "bg-blue-600 hover:bg-blue-700" : "bg-[#1a5276] text-white hover:bg-[#154360]"}`}
          >
            ☰ Menu
          </button>

          <div className="text-yellow-500 text-2xl" aria-hidden="true">
            ★ Decorative Star (Hidden from Screen Readers)
          </div>

          <div
            aria-live="polite"
            role="status"
            className={`p-3 rounded-md mt-4
            ${darkMode ? "bg-green-900 text-green-300" : "bg-green-100 text-green-800"}`}
          >
            ✅ Form submitted successfully!
          </div>
        </div>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Roles */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🧱 ARIA Roles
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 
          ${darkMode ? "border border-gray-700" : "border border-gray-300"}`}
        >
          <thead className={`${darkMode ? "bg-blue-600 text-white" : "bg-[#1a5276] text-white"}`}>
            <tr>
              <th className="border p-2">Role</th>
              <th className="border p-2">Purpose</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2">button</td>
              <td className="border p-2">Clickable element</td>
            </tr>

            <tr>
              <td className="border p-2">alert</td>
              <td className="border p-2">Important message</td>
            </tr>

            <tr>
              <td className="border p-2">dialog</td>
              <td className="border p-2">Modal window</td>
            </tr>

            <tr>
              <td className="border p-2">navigation</td>
              <td className="border p-2">Navigation links</td>
            </tr>

            <tr>
              <td className="border p-2">progressbar</td>
              <td className="border p-2">Task progress indicator</td>
            </tr>
          </tbody>
        </table>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Best Practices */}
        <h2
          className={`text-2xl font-semibold mb-3
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          💡 Best Practices
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Prefer native elements first.</li>
          <li>Use aria-label for non-text controls.</li>
          <li>Hide decorative elements with aria-hidden.</li>
          <li>Use role for custom components.</li>
          <li>Always test with screen readers.</li>
        </ul>

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Accessibility ensures usability for everyone.</li>
          <li>Use ARIA attributes to improve assistive tech support.</li>
          <li>Roles define custom UI semantics.</li>
        </ul>

        {/* Footer */}
        <footer
          className={`text-center text-sm mt-10 
          ${darkMode ? "text-gray-400" : "text-gray-600"}`}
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

export default AccessibilityAndARIA;
