import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const ConditionalStatements = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      {/* Main Container */}
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          📘 Conditional Statements in JavaScript
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Conditional statements
          </strong>{" "}
          are used to perform different actions based on specific conditions.
          They control program flow by executing code only when conditions are met.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Section: Types */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Types of Conditional Statements
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>if</strong> — executes if condition is true.</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>if...else</strong> — choose between two blocks.</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>else if</strong> — multiple conditions sequentially.</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>switch</strong> — compares with multiple values.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Examples */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Examples
        </h2>

        {/* if */}
        <h3 className="text-xl font-semibold text-blue-500 mt-6 mb-2">if Statement</h3>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base mb-6">
{`if (condition) {
  // code executes if condition is true
}`}
        </pre>

        {/* if-else */}
        <h3 className="text-xl font-semibold text-blue-500 mt-6 mb-2">if...else Statement</h3>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base mb-6">
{`if (condition) {
  // executes if condition is true
} else {
  // executes if condition is false
}`}
        </pre>

        {/* else-if */}
        <h3 className="text-xl font-semibold text-blue-500 mt-6 mb-2">else if Statement</h3>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base mb-6">
{`if (condition1) {
  // executes if condition1 is true
} else if (condition2) {
  // executes if condition2 is true
} else {
  // executes if all are false
}`}
        </pre>

        {/* Switch */}
        <h3 className="text-xl font-semibold text-blue-500 mt-6 mb-2">switch Statement</h3>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base mb-6">
{`switch (expression) {
  case value1:
    // executes if expression === value1
    break;
  case value2:
    // executes if expression === value2
    break;
  default:
    // executes if no case matches
}`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Ternary Operator */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Ternary Operator
        </h2>

        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base mb-4">
{`condition ? valueIfTrue : valueIfFalse;`}
        </pre>

        <p className="text-base mb-2">Example:</p>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base mb-6">
{`let age = 20;
let status = (age < 18) ? "minor" : "adult";
console.log(status); // Output: adult`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Best Practices */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Best Practices
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Write clean and simple conditions.</li>
          <li>Use switch when checking many fixed values.</li>
          <li>Avoid deeply nested if...else — use functions/logical operators.</li>
          <li>Always add a <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>default</strong> in switch.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Conclusion */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Conclusion
        </h2>

        <p className="text-lg mb-8">
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Conditional statements
          </strong>{" "}
          are crucial for decision-making in JavaScript and help programs respond dynamically.
        </p>

        {/* Footer */}
        <footer
          className={`text-center text-sm mt-10 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh
            <br />
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Upload Date:
            </strong>{" "}
            October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ConditionalStatements;
