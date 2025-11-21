import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const BestPractices = () => {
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
          💎 HTML — Best Practices
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          Writing clean and semantic HTML ensures webpages are
          <strong> readable</strong>, <strong> accessible</strong>, and
          <strong> SEO-friendly</strong>.
        </p>

        <p className="text-lg mb-6">
          Let’s explore essential HTML best practices every developer should
          follow. 👇
        </p>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Section 1 */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          1️⃣ Use Proper Doctype and HTML Structure
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Webpage</title>
  </head>
  <body>
    <h1>Hello World!</h1>
  </body>
</html>`}
        </pre>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Start with <code>&lt;!DOCTYPE html&gt;</code></li>
          <li>Include <code>lang</code> attribute</li>
          <li>Use proper meta tags</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Section 2 */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          2️⃣ Write Semantic HTML
        </h2>

        <p className="text-lg mb-4">
          Semantic tags improve accessibility and SEO.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<!-- ❌ Bad Example -->
<div id="header">My Website</div>

<!-- ✅ Good Example -->
<header>My Website</header>`}
        </pre>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Use layout tags like <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code></li>
          <li>Use <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code> for structure</li>
          <li>Use <code>&lt;nav&gt;</code> for navigation menus</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Section 3 */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          3️⃣ Keep HTML Clean and Readable
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Use consistent indentation</li>
          <li>Avoid inline CSS/JS</li>
          <li>Use meaningful class names</li>
        </ul>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<!-- ❌ Bad -->
<div class="bluebox2">Click</div>

<!-- ✅ Good -->
<div class="btn-primary">Click</div>`}
        </pre>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Section 4 */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          4️⃣ Add Alt Text to Images
        </h2>

        <p className="text-lg mb-4">Always use alt text for accessibility.</p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<img src="nature.jpg" alt="Beautiful mountain landscape">`}
        </pre>

        <p className="text-lg mb-6">
          If decorative, use <code>alt=""</code>.
        </p>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Section 5 */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          5️⃣ Optimize for Performance
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Minify files</li>
          <li>Use optimized images</li>
          <li>Use <code>defer</code> for JS</li>
          <li>Use CDN for assets</li>
        </ul>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<script src="main.js" defer></script>`}
        </pre>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Section 6 */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          6️⃣ Accessibility and ARIA Support
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Follow heading hierarchy</li>
          <li>Label form inputs</li>
          <li>Use ARIA for dynamic components</li>
          <li>Ensure good color contrast</li>
        </ul>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<button aria-label="Close popup">❌</button>
<input type="text" aria-required="true" placeholder="Enter your name">`}
        </pre>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Section 7 */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          7️⃣ Use Meta Tags and SEO Practices
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<meta name="description" content="Learn HTML Best Practices">
<meta name="keywords" content="HTML, web development, coding, SEO">`}
        </pre>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Include good titles</li>
          <li>Use proper headings</li>
          <li>Add meta descriptions</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Section 8 */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          8️⃣ Validate Your HTML Code
        </h2>

        <p className="text-lg mb-6">
          Use the{" "}
          <a
            href="https://validator.w3.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 underline"
          >
            W3C HTML Validator
          </a>
        </p>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📋 Summary — HTML Best Practices Checklist
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Use proper structure</li>
          <li>Write semantic HTML</li>
          <li>Keep code readable</li>
          <li>Optimize SEO and performance</li>
          <li>Validate regularly</li>
        </ul>

        {/* Footer */}
        <footer className={`text-center text-sm mt-10 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default BestPractices;
