import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Variables = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          📘 Variables in JavaScript
        </h1>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          A <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>variable</strong> in JavaScript is a{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>container used to store data values</strong>.  
          Variables allow programs to store, modify, and reuse data.
        </p>

        {/* Declaration */}
        <h2
          className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🟢 Ways to Declare Variables
        </h2>
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          There are <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>three ways</strong> to declare variables in JavaScript:
        </p>
        <ul className={`list-disc list-inside ml-4 mb-6 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">var</code>
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">let</code>
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">const</code>
          </li>
        </ul>

        <h3
          className={`text-xl font-semibold mb-2 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Important Notes
        </h3>
        <ul className={`list-disc list-inside ml-4 mb-6 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>
            Variables declared with{" "}
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">var</code> or{" "}
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">let</code> can be reassigned.
          </li>
          <li>
            Variables declared with{" "}
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">const</code> cannot be reassigned.
          </li>
        </ul>

        <p className={`font-semibold text-lg mb-2 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          Example:
        </p>
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-6 text-[15px] overflow-x-auto">
          <code>
{`const panCard = "1234-5678-9012-3456";
let age = 25;
var name = "John Doe";`}
          </code>
        </pre>

        <ol className={`list-decimal list-inside mb-6 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>
            <code className={darkMode ? "text-blue-300" : "text-blue-600"}>panCard</code> is a constant variable (cannot be changed).
          </li>
          <li>
            <code className={darkMode ? "text-blue-300" : "text-blue-600"}>age</code> can be reassigned.
          </li>
          <li>
            <code className={darkMode ? "text-blue-300" : "text-blue-600"}>name</code> can also be reassigned.
          </li>
        </ol>

        <p className={`text-lg mb-8 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          ✅ Use <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>const</strong> for values that do not change, and{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>let</strong> for variables that might.  
          Avoid <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>var</strong> in modern JavaScript due to potential scope issues.
        </p>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Difference Section */}
        <h2 className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          💡 Difference between var, let, and const
        </h2>

        <h3 className={`text-xl font-semibold mb-2 transition-colors duration-300 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔸 Scope
        </h3>
        <ul className={`list-disc list-inside mb-4 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>var:</strong> Function-scoped — accessible throughout a function.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>let:</strong> Block-scoped — accessible only within the block{" "}
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1 rounded">{`{}`}</code>.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>const:</strong> Block-scoped — accessible only within the block{" "}
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1 rounded">{`{}`}</code>.
          </li>
        </ul>

        <h3 className={`text-xl font-semibold mb-2 transition-colors duration-300 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔸 Reassignment
        </h3>
        <ul className={`list-disc list-inside mb-4 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>var:</strong> Can be reassigned.
          </li>
          <li className={`text-gray-300`}>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>let:</strong> Can be reassigned.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>const:</strong> Cannot be reassigned.
          </li>
        </ul>

        <h3 className={`text-xl font-semibold mb-2 transition-colors duration-300 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔸 Hoisting
        </h3>
        <ul className={`list-disc list-inside mb-4 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>var:</strong> Hoisted and initialized with{" "}
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1 rounded">undefined</code>.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>let:</strong> Hoisted but not initialized (temporal dead zone).
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>const:</strong> Hoisted but not initialized (temporal dead zone).
          </li>
        </ul>

        <h3 className={`text-xl font-semibold mb-2 transition-colors duration-300 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔸 Use Cases
        </h3>
        <ul className={`list-disc list-inside mb-6 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>var:</strong> Avoid using in modern code.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>let:</strong> Use for variables that may change.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>const:</strong> Use for constants or references that should not change.
          </li>
        </ul>

        <p className={`font-semibold text-lg mb-2 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          Example:
        </p>
        <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mb-8 text-[15px] overflow-x-auto">
          <code>
{`var x = 10;   // function-scoped, can be reassigned
let y = 20;   // block-scoped, can be reassigned
const z = 30; // block-scoped, cannot be reassigned`}
          </code>
        </pre>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Console Methods */}
        <h2 className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🖥️ JavaScript Console Methods
        </h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          The <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>console</strong> object provides methods for developers to log, debug, and monitor JavaScript code.
        </p>

        <ul className={`list-disc list-inside mb-8 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.log()</code> → Print messages or values to the console.
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.error()</code> → Display error messages.
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.warn()</code> → Display warning messages.
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.table()</code> → Show data in table format.
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.info()</code> → Display informational messages.
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.debug()</code> → Show debug messages.
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.clear()</code> → Clear the console output.
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.time()</code> /{" "}
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.timeEnd()</code> → Measure code execution time.
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.group()</code> /{" "}
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.groupEnd()</code> → Group related log messages.
          </li>
          <li>
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">console.trace()</code> → Display the stack trace.
          </li>
        </ul>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Footer */}
        <footer className={`text-center text-sm mt-10 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Author:</strong> Bhupendra Singh <br />
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Upload Date:</strong> October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Variables;
