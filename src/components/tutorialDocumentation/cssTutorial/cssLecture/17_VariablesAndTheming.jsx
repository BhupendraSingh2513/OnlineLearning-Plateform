import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const VariablesAndTheming = () => {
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
          🎨 CSS Variables & Theming — Using :root for Global Styles
        </h1>

        <p className="text-lg mb-4">
          CSS Variables (custom properties) allow you to store reusable values —
          like colors, spacing, or fonts — and use them throughout your website.
          They are powerful for creating themes (light/dark mode).
        </p>

        <hr className="border-gray-300 my-8" />

        {/* What are CSS variables */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What Are CSS Variables?
        </h2>

        <p className="text-lg mb-4">
          CSS Variables use the <code>--variable-name</code> syntax and are accessed using 
          <code>var()</code>. They are dynamic and inherited through the DOM.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-8 overflow-x-auto">
{`:root {
  --main-color: #4e73df;
  --text-color: #222;
}

h1 {
  color: var(--main-color);
}
p {
  color: var(--text-color);
}`}
        </pre>

        <div className="bg-blue-50 text-blue-700 border-l-4 border-blue-600 p-4 rounded mb-6">
          💡 **:root is the topmost element (same as html)**  
          Variables defined in <strong>:root</strong> are available globally.
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Theming Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Creating Themes Using CSS Variables
        </h2>

        <p className="text-lg mb-4">
          You can define a **default theme** in <code>:root</code> and then override variables
          inside another class — like <code>.dark-theme</code> or <code>.light-theme</code>.
        </p>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">
          Example: Light & Dark Theme
        </h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-8 overflow-x-auto">
{`:root {
  --bg-color: #ffffff;
  --text-color: #222;
  --accent-color: #4e73df;
}

.dark-theme {
  --bg-color: #1f1f1f;
  --text-color: #f1f1f1;
  --accent-color: #f6c23e;
}

body {
  background: var(--bg-color);
  color: var(--text-color);
}

button {
  background: var(--accent-color);
  color: white;
}`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Live Preview */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          👀 Live Theme Demo
        </h2>

        <ThemeDemo />

        <hr className="border-gray-300 my-10" />

        {/* Advantages */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Advantages of CSS Variables
        </h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>Reusable — define once, use everywhere</li>
          <li>Dynamic — can be changed using JavaScript</li>
          <li>Great for theming (light/dark modes)</li>
          <li>Better maintainability</li>
          <li>Faster design updates</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          📋 Summary — CSS Variables & Theming
        </h2>

        <ul className="list-disc list-inside ml-4 text-lg mb-6">
          <li>Define global variables in <code>:root</code></li>
          <li>Use variables using <code>var(--name)</code></li>
          <li>Create theme classes (dark/light)</li>
          <li>Override variables inside theme classes</li>
          <li>Easy to update entire website’s color palette</li>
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

/* Live Theme Toggle Component */
function ThemeDemo() {
  const [dark, setDark] = React.useState(false);

  return (
    <div
      className={`p-6 rounded-xl shadow-md mb-10 transition-all duration-300 ${
        dark ? "bg-[#1f1f1f] text-white" : "bg-gray-100 text-gray-800"
      }`}
    >
      <h3 className="text-2xl font-semibold mb-2">
        {dark ? "Dark Theme Active" : "Light Theme Active"}
      </h3>

      <p className="mb-4">
        This box changes theme using CSS variables controlled by a state toggle.
      </p>

      <button
        onClick={() => setDark(!dark)}
        className={`px-5 py-2 rounded-lg font-semibold transition ${
          dark
            ? "bg-[#f6c23e] text-black"
            : "bg-[#4e73df] text-white"
        }`}
      >
        Toggle Theme
      </button>
    </div>
  );
}

export default VariablesAndTheming;
