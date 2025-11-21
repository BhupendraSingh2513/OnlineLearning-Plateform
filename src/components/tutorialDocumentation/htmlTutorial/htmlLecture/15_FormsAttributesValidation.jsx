import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const FormsAttributesValidation = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-white" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300 ${
          darkMode
            ? "bg-gray-800 border-blue-500"
            : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 transition-all duration-300 ${
            darkMode ? "text-blue-400" : "text-[#1a5276]"
          }`}
        >
          ✅ HTML — Form Attributes & Validation
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          Form attributes control how data is collected and submitted, while{" "}
          <strong className="text-blue-600 dark:text-blue-400">validation</strong>{" "}
          ensures that the data entered by the user is{" "}
          <strong>correct, complete, and meaningful</strong>.
        </p>

        <p className="text-lg mb-6">
          HTML5 provides built-in validation features — no JavaScript required.
        </p>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Section 1 — Common Form Attributes */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Form Attributes
        </h2>

        <table
          className={`w-full border-collapse border text-center text-sm sm:text-base mb-8 ${
            darkMode
              ? "border-gray-600 bg-gray-800 text-white"
              : "border-gray-300 bg-white"
          }`}
        >
          <thead
            className={`${darkMode ? "bg-blue-600" : "bg-[#1a5276]"} text-white`}
          >
            <tr>
              <th className="border p-2">Attribute</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">action</td>
              <td className="border p-2">Where to send data</td>
              <td className="border p-2">action="/submit"</td>
            </tr>
            <tr>
              <td className="border p-2">method</td>
              <td className="border p-2">HTTP method</td>
              <td className="border p-2">method="post"</td>
            </tr>
            <tr>
              <td className="border p-2">enctype</td>
              <td className="border p-2">Form encoding type</td>
              <td className="border p-2">multipart/form-data</td>
            </tr>
            <tr>
              <td className="border p-2">autocomplete</td>
              <td className="border p-2">Enable autocomplete</td>
              <td className="border p-2">autocomplete="on"</td>
            </tr>
            <tr>
              <td className="border p-2">novalidate</td>
              <td className="border p-2">Disable HTML validation</td>
              <td className="border p-2">&lt;form novalidate&gt;</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Section 2 — Common Input Attributes */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Input Attributes
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>required</strong> — must be filled.</li>
          <li><strong>readonly</strong> — user can't change.</li>
          <li><strong>disabled</strong> — not usable or submitted.</li>
          <li><strong>placeholder</strong> — hint text.</li>
          <li><strong>value</strong> — default value.</li>
          <li><strong>min / max</strong> — numeric/date limits.</li>
          <li><strong>pattern</strong> — RegEx validation.</li>
          <li><strong>maxlength / minlength</strong> — character limits.</li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Section 3 — Example Code */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example — HTML Form with Validation
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto text-[#d63384] border ${
            darkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-gray-100 border-gray-300"
          }`}
        >
{`<form action="/submit" method="post">
  <label>Username:</label>
  <input type="text" required minlength="3" maxlength="15">

  <label>Email:</label>
  <input type="email" required>

  <label>Password:</label>
  <input type="password" required pattern="[A-Za-z0-9]{6,}">

  <input type="submit" value="Register">
</form>`}
        </pre>

        {/* Live Demo */}
        <div
          className={`p-6 rounded-lg mb-8 max-w-lg mx-auto border ${
            darkMode
              ? "bg-gray-700 border-blue-500"
              : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
            <label
              htmlFor="username"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Username (3–15 chars):
            </label>
            <input
              type="text"
              id="username"
              required
              minLength="3"
              maxLength="15"
              className={`border p-2 rounded focus:ring-2 transition-all ${
                darkMode
                  ? "bg-gray-800 border-gray-600 text-white focus:ring-blue-400"
                  : "border-gray-300 focus:ring-[#1a5276]"
              }`}
            />

            <label
              htmlFor="email"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Email:
            </label>
            <input
              type="email"
              id="email"
              required
              className={`border p-2 rounded focus:ring-2 transition-all ${
                darkMode
                  ? "bg-gray-800 border-gray-600 text-white focus:ring-blue-400"
                  : "border-gray-300 focus:ring-[#1a5276]"
              }`}
            />

            <label
              htmlFor="password"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Password (min 6 chars):
            </label>
            <input
              type="password"
              id="password"
              pattern="[A-Za-z0-9]{6,}"
              required
              className={`border p-2 rounded focus:ring-2 transition-all ${
                darkMode
                  ? "bg-gray-800 border-gray-600 text-white focus:ring-blue-400"
                  : "border-gray-300 focus:ring-[#1a5276]"
              }`}
            />

            <button
              className={`py-2 rounded transition-all ${
                darkMode
                  ? "bg-blue-500 hover:bg-blue-600"
                  : "bg-[#1a5276] hover:bg-[#154360]"
              } text-white`}
            >
              Register
            </button>
          </form>
        </div>

        <p className="text-lg mb-6">
          Try submitting the form — you'll see built-in browser validation.
        </p>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Pattern attribute */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Using the <code>pattern</code> Attribute
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto text-[#d63384] border ${
            darkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-gray-100 border-gray-300"
          }`}
        >
{`<input type="text" 
pattern="[A-Za-z]{3,}" 
title="Only letters, minimum 3 characters">`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>[A-Za-z]</strong> — letters only</li>
          <li><strong>{`{3,}`}</strong> — at least 3 characters</li>
          <li><strong>title</strong> — custom validation message</li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Built-in HTML validation */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Built-in HTML Validation Types
        </h2>

        <table
          className={`w-full border-collapse border text-center mb-8 ${
            darkMode ? "bg-gray-800 border-gray-600" : "bg-white border-gray-300"
          }`}
        >
          <thead
            className={`${darkMode ? "bg-blue-600" : "bg-[#1a5276]"} text-white`}
          >
            <tr>
              <th className="border p-2">Input Type</th>
              <th className="border p-2">Validation Rule</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">type="email"</td>
              <td className="border p-2">Valid email format</td>
            </tr>
            <tr>
              <td className="border p-2">type="url"</td>
              <td className="border p-2">Valid URL</td>
            </tr>
            <tr>
              <td className="border p-2">type="number"</td>
              <td className="border p-2">Numeric only</td>
            </tr>
            <tr>
              <td className="border p-2">type="tel"</td>
              <td className="border p-2">Phone format</td>
            </tr>
            <tr>
              <td className="border p-2">required</td>
              <td className="border p-2">Cannot be empty</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Disabled vs Readonly */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Disabled vs Readonly
        </h2>

        <table
          className={`w-full border-collapse border text-center mb-8 ${
            darkMode ? "bg-gray-800 border-gray-600" : "bg-white border-gray-300"
          }`}
        >
          <thead
            className={`${darkMode ? "bg-blue-600" : "bg-[#1a5276]"} text-white`}
          >
            <tr>
              <th className="border p-2">Attribute</th>
              <th className="border p-2">Behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">readonly</td>
              <td className="border p-2">Visible but cannot be edited</td>
            </tr>
            <tr>
              <td className="border p-2">disabled</td>
              <td className="border p-2">Not usable & not submitted</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Forms use attributes like <strong>action</strong> & <strong>method</strong>.</li>
          <li>Validation ensures proper user input.</li>
          <li>Use <strong>required</strong>, <strong>pattern</strong>, <strong>min/max</strong>.</li>
          <li>Built-in validation reduces JavaScript usage.</li>
          <li><strong>readonly</strong> vs <strong>disabled</strong> have different behavior.</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 dark:text-gray-300 text-sm mt-10">
          <p>
            <strong className="text-blue-600 dark:text-blue-400">Author:</strong>{" "}
            Bhupendra Singh <br />
            <strong className="text-blue-600 dark:text-blue-400">
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default FormsAttributesValidation;
