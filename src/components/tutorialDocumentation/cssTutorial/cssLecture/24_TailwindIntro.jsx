import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const TailwindIntro = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-colors duration-300
      ${darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-colors 
        ${darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"}`}
      >

        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 transition-colors
          ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}
        >
          🌬️ Tailwind CSS Introduction — Utility-First Styling
        </h1>

        <p className="text-lg mb-4">
          Tailwind CSS is a <strong className="text-blue-500">utility-first CSS framework</strong> 
          that provides low-level classes like <code>p-4</code>, <code>text-xl</code>, 
          <code>bg-blue-500</code> to build modern UI quickly — without writing custom CSS files.
        </p>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* What is Tailwind */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 What is Utility-First Styling?
        </h2>

        <p className="text-lg mb-4">Utility-first means instead of writing CSS like:</p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg overflow-x-auto mb-6">
{`/* Traditional CSS */
.button {
  background: #1a5276;
  padding: 12px 24px;
  color: white;
  border-radius: 8px;
}`}
        </pre>

        <p className="text-lg mb-4">You directly write Tailwind classes in your HTML or JSX:</p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg overflow-x-auto mb-6">
{`<button class="bg-[#1a5276] text-white px-6 py-3 rounded-lg">
  Click Me
</button>`}
        </pre>

        <div
          className={`border-l-4 p-4 mb-6 
          ${darkMode ? "bg-blue-900 border-blue-400 text-blue-200" : "bg-blue-50 border-blue-600 text-blue-800"}`}
        >
          You don't create CSS classes — just combine tiny utilities to design quickly.
        </div>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Why Tailwind */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Why Use Tailwind CSS?
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>⚡ Build UI fast without writing CSS manually</li>
          <li>🎨 Highly customizable</li>
          <li>📱 Responsive built-in</li>
          <li>🧩 No class naming confusion</li>
          <li>🛠 Great for React & modern apps</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Utility Examples */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Common Tailwind Utilities
        </h2>

        <div className="overflow-x-auto mb-6">
          <table
            className={`w-full border-collapse text-center text-sm sm:text-base 
            ${darkMode ? "border-gray-700 text-gray-200" : "border-gray-300 text-gray-800"}`}
          >
            <thead className={`${darkMode ? "bg-blue-600" : "bg-[#1a5276]"} text-white`}>
              <tr>
                <th className="border p-2">Category</th>
                <th className="border p-2">Examples</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border p-2">Spacing</td><td className="border p-2">p-4, m-2, px-6, py-3</td></tr>
              <tr><td className="border p-2">Colors</td><td className="border p-2">bg-blue-500, text-gray-700</td></tr>
              <tr><td className="border p-2">Typography</td><td className="border p-2">text-xl, font-bold</td></tr>
              <tr><td className="border p-2">Flex Layout</td><td className="border p-2">flex, justify-center</td></tr>
              <tr><td className="border p-2">Border</td><td className="border p-2">rounded-lg, border-2</td></tr>
              <tr><td className="border p-2">Effects</td><td className="border p-2">shadow-lg, opacity-75</td></tr>
            </tbody>
          </table>
        </div>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Live Demo */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Live Demo — Creating a Card Using Only Tailwind
        </h2>

        <div className={`p-6 rounded-lg shadow-inner mb-8 ${darkMode ? "bg-gray-700" : "bg-gray-100"}`}>
          <div
            className={`p-6 rounded-xl shadow-lg max-w-sm mx-auto transition 
            ${darkMode ? "bg-gray-900 text-gray-200" : "bg-white text-gray-700"}`}
          >
            <h3 className={`text-xl font-semibold mb-2 ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}>
              Tailwind Card
            </h3>
            <p className="mb-4">This card is built using ONLY utility classes.</p>
            <button
              className={`px-5 py-2 rounded-md shadow transition
              ${darkMode ? "bg-blue-600 hover:bg-blue-700" : "bg-[#1a5276] hover:bg-[#163f5a] text-white"}`}
            >
              Learn More
            </button>
          </div>
        </div>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<div class="bg-white p-6 rounded-xl shadow-lg">
  <h3 class="text-xl text-blue-700 font-semibold">Tailwind Card</h3>
  <p class="text-gray-700">This card uses utility classes only.</p>
  <button class="bg-blue-700 text-white px-5 py-2 rounded">Learn More</button>
</div>`}
        </pre>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Responsive Design */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Tailwind Responsive Classes
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`text-lg        /* default (mobile) */
sm:text-xl     /* small screens */
md:text-2xl    /* medium screens */
lg:text-3xl    /* large screens */`}
        </pre>

        <div className="text-center p-4 rounded-lg mb-8 bg-green-200 dark:bg-green-900 ">
          <h1 className="text-lg sm:text-xl md:text-3xl lg:text-4xl font-bold text-[#0d47a1]">
            Resize the browser — text grows with breakpoints!
          </h1>
        </div>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Benefits */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Benefits of Utility-First CSS
        </h2>

        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li>No separate CSS file editing</li>
          <li>Faster development</li>
          <li>Cleaner component structure</li>
          <li>Better consistency</li>
          <li>Perfect for React apps</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Summary */}
        <h2 className={`text-2xl font-semibold mb-4 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          📋 Summary — Tailwind CSS Intro
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-10 
          ${darkMode ? "border-gray-700 text-gray-200" : "border-gray-300 text-gray-700"}`}
        >
          <thead className={`${darkMode ? "bg-blue-600" : "bg-[#1a5276]"} text-white`}>
            <tr>
              <th className="border p-2">Topic</th>
              <th className="border p-2">Explanation</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border p-2">Utility-First</td><td className="border p-2">Reusable classes</td></tr>
            <tr><td className="border p-2">Example</td><td className="border p-2">p-4 bg-blue-500</td></tr>
            <tr><td className="border p-2">Responsive</td><td className="border p-2">sm:, md:, lg:</td></tr>
            <tr><td className="border p-2">Advantage</td><td className="border p-2">Fast clean UI</td></tr>
          </tbody>
        </table>

        {/* Footer */}
        <footer className={`text-center text-sm mt-10 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
          <p>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>Author:</strong> Bhupendra Singh <br />
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>Upload Date:</strong> November 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default TailwindIntro;
