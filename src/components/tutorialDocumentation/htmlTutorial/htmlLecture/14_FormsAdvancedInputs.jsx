import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const FormsAdvancedInputs = () => {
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
            ? "bg-gray-800 border-[#4aa3ff]"
            : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 transition-all duration-300 ${
            darkMode ? "text-blue-400" : "text-[#1a5276]"
          }`}
        >
          🧩 HTML — Forms Advanced Inputs
        </h1>

        {/* Intro */}
        <p className="text-lg mb-4">
          HTML5 introduced many{" "}
          <strong className="text-blue-600 dark:text-blue-400">
            advanced input types
          </strong>{" "}
          that enhance user experience by providing built-in validation,
          controls, and UI widgets.
        </p>
        <p className="text-lg mb-6">
          These inputs make forms more powerful, user-friendly, and interactive —
          without needing JavaScript.
        </p>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Advanced Input Types Overview */}
        <h2
          className={`text-2xl font-semibold mb-4 transition-all duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Advanced Input Types
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>date</strong> — Select a date.</li>
          <li><strong>time</strong> — Select a time.</li>
          <li><strong>datetime-local</strong> — Select both date and time.</li>
          <li><strong>color</strong> — Choose a color.</li>
          <li><strong>range</strong> — Slider input.</li>
          <li><strong>file</strong> — Upload files.</li>
          <li><strong>number</strong> — Numeric input only.</li>
          <li><strong>search</strong> — Search styled box.</li>
          <li><strong>tel</strong> — Telephone input.</li>
          <li><strong>url</strong> — Valid URLs only.</li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Live Form Demo */}
        <h2
          className={`text-2xl font-semibold mb-4 transition-all duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example — Advanced Form Inputs
        </h2>

        <div
          className={`border p-6 rounded-lg mb-8 max-w-lg mx-auto transition-all duration-300 ${
            darkMode
              ? "bg-gray-700 border-blue-500"
              : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <form className="flex flex-col gap-4">
            {/* date */}
            <label
              htmlFor="birthday"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Select your Birth Date:
            </label>
            <input
              type="date"
              id="birthday"
              className={`border p-2 rounded focus:ring-2 transition-all duration-300 ${
                darkMode
                  ? "bg-gray-800 border-gray-600 text-white focus:ring-blue-500"
                  : "border-gray-300 focus:ring-[#1a5276]"
              }`}
            />

            {/* time */}
            <label
              htmlFor="appt-time"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Choose Meeting Time:
            </label>
            <input
              type="time"
              id="appt-time"
              className={`border p-2 rounded transition-all ${
                darkMode
                  ? "bg-gray-800 border-gray-600 text-white focus:ring-blue-500"
                  : "border-gray-300 focus:ring-[#1a5276]"
              }`}
            />

            {/* color */}
            <label
              htmlFor="fav-color"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Pick a Favorite Color:
            </label>
            <input
              type="color"
              id="fav-color"
              className="w-16 h-10 border border-gray-300 dark:border-gray-600 rounded"
            />

            {/* range */}
            <label
              htmlFor="volume"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Adjust Volume:
            </label>
            <input
              type="range"
              id="volume"
              min="0"
              max="100"
              className={`accent-[#1a5276] ${
                darkMode ? "accent-blue-500" : ""
              }`}
            />

            {/* file */}
            <label
              htmlFor="resume"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Upload Resume (PDF only):
            </label>
            <input
              type="file"
              id="resume"
              accept=".pdf"
              className={`border p-2 rounded ${
                darkMode ? "bg-gray-800 border-gray-600 text-white" : "border-gray-300"
              }`}
            />

            {/* URL */}
            <label
              htmlFor="website"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Personal Website:
            </label>
            <input
              type="url"
              id="website"
              placeholder="https://example.com"
              className={`border p-2 rounded focus:ring-2 transition-all ${
                darkMode
                  ? "bg-gray-800 border-gray-600 text-white focus:ring-blue-500"
                  : "border-gray-300 focus:ring-[#1a5276]"
              }`}
            />

            {/* Telephone */}
            <label
              htmlFor="phone"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Phone Number:
            </label>
            <input
              type="tel"
              id="phone"
              placeholder="123-456-7890"
              className={`border p-2 rounded focus:ring-2 transition-all ${
                darkMode
                  ? "bg-gray-800 border-gray-600 text-white focus:ring-blue-500"
                  : "border-gray-300 focus:ring-[#1a5276]"
              }`}
            />

            {/* search */}
            <label
              htmlFor="search"
              className={`font-semibold ${
                darkMode ? "text-blue-300" : "text-[#0d47a1]"
              }`}
            >
              Search Topic:
            </label>
            <input
              type="search"
              id="search"
              placeholder="Search here..."
              className={`border p-2 rounded focus:ring-2 transition-all ${
                darkMode
                  ? "bg-gray-800 border-gray-600 text-white focus:ring-blue-500"
                  : "border-gray-300 focus:ring-[#1a5276]"
              }`}
            />

            <button
              type="submit"
              className={`py-2 rounded transition-all ${
                darkMode
                  ? "bg-blue-500 hover:bg-blue-600 text-white"
                  : "bg-[#1a5276] hover:bg-[#154360] text-white"
              }`}
            >
              Submit Form
            </button>
          </form>
        </div>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* datalist */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Using &lt;datalist&gt; for Suggestions
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto text-[#d63384] border transition-all ${
            darkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-gray-100 border-gray-300"
          }`}
        >{`<label for="browser">Choose your browser:</label>
<input list="browsers" id="browser" name="browser">
<datalist id="browsers">
  <option value="Chrome">
  <option value="Firefox">
  <option value="Edge">
  <option value="Safari">
</datalist>`}</pre>

        <div
          className={`border p-6 rounded-lg mb-8 max-w-md mx-auto transition-all ${
            darkMode
              ? "bg-gray-700 border-blue-500"
              : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <label
            htmlFor="browser"
            className={`font-semibold ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            Choose your browser:
          </label>
          <input
            list="browsers"
            id="browser"
            name="browser"
            className={`border p-2 rounded w-full focus:ring-2 ${
              darkMode
                ? "bg-gray-800 border-gray-600 text-white focus:ring-blue-500"
                : "border-gray-300 focus:ring-[#1a5276]"
            }`}
          />
          <datalist id="browsers">
            <option value="Chrome" />
            <option value="Firefox" />
            <option value="Edge" />
            <option value="Safari" />
          </datalist>
        </div>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* select dropdown */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Dropdown Menu using &lt;select&gt;
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto text-[#d63384] border transition-all ${
            darkMode
              ? "bg-gray-800 border-gray-700"
              : "bg-gray-100 border-gray-300"
          }`}
        >{`<label for="country">Choose your country:</label>
<select id="country" name="country">
  <option value="india">India</option>
  <option value="usa">USA</option>
  <option value="uk">UK</option>
</select>`}</pre>

        <div
          className={`border p-6 rounded-lg mb-8 max-w-md mx-auto ${
            darkMode
              ? "bg-gray-700 border-blue-500"
              : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <label
            htmlFor="country"
            className={`font-semibold ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            Choose your country:
          </label>
          <select
            id="country"
            className={`border p-2 rounded w-full focus:ring-2 ${
              darkMode
                ? "bg-gray-800 border-gray-600 text-white focus:ring-blue-500"
                : "border-gray-300 focus:ring-[#1a5276]"
            }`}
          >
            <option>India</option>
            <option>USA</option>
            <option>UK</option>
            <option>Canada</option>
          </select>
        </div>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Table */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          📊 Common Attributes for Advanced Inputs
        </h2>

        <table
          className={`w-full border-collapse border text-center text-sm sm:text-base mb-8 transition-all ${
            darkMode
              ? "border-gray-600 bg-gray-800 text-white"
              : "border-gray-300 bg-white text-black"
          }`}
        >
          <thead
            className={`${
              darkMode ? "bg-blue-600 text-white" : "bg-[#1a5276] text-white"
            }`}
          >
            <tr>
              <th className="border p-2">Attribute</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">min / max</td>
              <td className="border p-2">Defines numeric or range limits</td>
              <td className="border p-2">&lt;input type="number" min="1" max="10"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">step</td>
              <td className="border p-2">Controls increment value</td>
              <td className="border p-2">&lt;input type="range" step="10"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">accept</td>
              <td className="border p-2">Restricts upload file types</td>
              <td className="border p-2">&lt;input type="file" accept=".pdf"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">list</td>
              <td className="border p-2">Connects to a datalist</td>
              <td className="border p-2">&lt;input list="options"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">multiple</td>
              <td className="border p-2">Allows multiple file selections</td>
              <td className="border p-2">&lt;input type="file" multiple&gt;</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>HTML5 introduced modern, user-friendly form inputs.</li>
          <li>Inputs like <strong>date</strong>, <strong>color</strong>, and <strong>range</strong> simplify user data entry.</li>
          <li><strong>datalist</strong> and <strong>select</strong> improve usability.</li>
          <li>Use proper attributes like <strong>min</strong>, <strong>max</strong>, <strong>step</strong>.</li>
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

export default FormsAdvancedInputs;
