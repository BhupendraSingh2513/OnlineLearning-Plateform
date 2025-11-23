import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Comparison = () => {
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
        {/* Page Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          ⚖️ JavaScript Comparison Operators
        </h1>

        {/* Introduction */}
        <p className={`text-lg mb-8 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          In JavaScript, <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>comparison operators</strong> are used to compare values and determine the relationship
          between them. These operators return a boolean value: <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">true</code> or{" "}
          <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">false</code>.
        </p>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Section 1 - Strict Equality */}
        <h2
          className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Strict Equality (<code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">===</code>)
        </h2>
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          The <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>strict equality operator</strong> checks both the <strong>value</strong> and <strong>type</strong> of the operands.
        </p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-[15px] overflow-x-auto mb-8">
{`console.log(5 === 5); // true
console.log(5 === "5"); // false
console.log(true === 1); // false
console.log(null === undefined); // false
console.log(Object.is(NaN, NaN)); // true`}
        </pre>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Section 2 - Loose Equality */}
        <h2
          className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Loose Equality (<code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">==</code>)
        </h2>
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          The <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>loose equality operator</strong> compares values after performing type conversion (coercion). It’s less strict and can
          produce unexpected results.
        </p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-[15px] overflow-x-auto mb-8">
{`console.log(5 == 5); // true
console.log(5 == "5"); // true
console.log(true == 1); // true
console.log(false == 0); // true
console.log(null == undefined); // true
console.log(NaN == NaN); // false`}
        </pre>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Section 3 - Relational Operators */}
        <h2 className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>🔹 Relational Operators</h2>
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          These operators are used to compare the <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>relative order</strong> of two values (greater than, less than, etc.).
        </p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-[15px] overflow-x-auto mb-8">
{`console.log(5 > 3); // true
console.log(5 < 3); // false
console.log("abc" > "ab"); // true
console.log("2" > "12"); // true (string comparison)
console.log(null >= 0); // true
console.log(undefined > 0); // false`}
        </pre>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Section 4 - Comparing Different Types */}
        <h2 className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>🔹 Comparing Different Types</h2>
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          When comparing values of <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>different types</strong>, JavaScript automatically converts them into compatible types before comparison.
        </p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-[15px] overflow-x-auto mb-8">
{`console.log(5 > "3"); // true
console.log("5" < 3); // false
console.log(true > false); // true
console.log(null > -1); // true
console.log(undefined == null); // true
console.log(undefined === null); // false`}
        </pre>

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

export default Comparison;
