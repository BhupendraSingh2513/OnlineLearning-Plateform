import React from "react";

const ConditionalStatements = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      {/* Main Container */}
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 Conditional Statements in JavaScript
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          <strong className="text-blue-600">Conditional statements</strong> are used to perform
          different actions based on specific conditions. They control the program flow by executing
          certain blocks of code only when defined conditions are met.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Section: Types */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Types of Conditional Statements
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">if statement:</strong> Executes a block of code if a
            condition is true.
          </li>
          <li>
            <strong className="text-blue-600">if...else statement:</strong> Executes one block if a
            condition is true, another if false.
          </li>
          <li>
            <strong className="text-blue-600">else if statement:</strong> Tests multiple conditions
            sequentially.
          </li>
          <li>
            <strong className="text-blue-600">switch statement:</strong> Compares an expression
            against multiple values.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section: Examples */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Examples</h2>

        {/* Example - if */}
        <h3 className="text-xl font-semibold text-[#1565c0] mt-6 mb-2">if Statement</h3>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base font-mono mb-6">
          <code>{`if (condition) {
  // code executes if condition is true
}`}</code>
        </pre>

        {/* Example - if else */}
        <h3 className="text-xl font-semibold text-[#1565c0] mt-6 mb-2">if...else Statement</h3>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base font-mono mb-6">
          <code>{`if (condition) {
  // executes if condition is true
} else {
  // executes if condition is false
}`}</code>
        </pre>

        {/* Example - else if */}
        <h3 className="text-xl font-semibold text-[#1565c0] mt-6 mb-2">else if Statement</h3>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base font-mono mb-6">
          <code>{`if (condition1) {
  // executes if condition1 is true
} else if (condition2) {
  // executes if condition2 is true
} else {
  // executes if all are false
}`}</code>
        </pre>

        {/* Example - switch */}
        <h3 className="text-xl font-semibold text-[#1565c0] mt-6 mb-2">switch Statement</h3>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base font-mono mb-6">
          <code>{`switch (expression) {
  case value1:
    // executes if expression === value1
    break;
  case value2:
    // executes if expression === value2
    break;
  default:
    // executes if no case matches
}`}</code>
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section: Ternary Operator */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Ternary Operator</h2>

        <p className="text-lg mb-4">
          The <strong className="text-blue-600">ternary operator</strong> provides a shorthand for
          <strong> if...else</strong>. It takes three operands: a condition, a value if true, and a
          value if false.
        </p>

        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base font-mono mb-6">
          <code>{`condition ? valueIfTrue : valueIfFalse;`}</code>
        </pre>

        <p className="text-base mb-2">Example:</p>
        <pre className="bg-gray-900 text-gray-100 p-5 rounded-xl overflow-x-auto text-sm sm:text-base font-mono mb-6">
          <code>{`let age = 20;
let status = (age < 18) ? "minor" : "adult";
console.log(status); // Output: adult`}</code>
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section: Best Practices */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Best Practices</h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Write simple, clear conditions for better readability.</li>
          <li>
            Use <strong className="text-blue-600">switch</strong> when checking multiple discrete
            values.
          </li>
          <li>
            Avoid deeply nested <strong className="text-blue-600">if</strong> statements — refactor
            with functions or logical operators.
          </li>
          <li>
            Always include a <strong className="text-blue-600">default</strong> case in switch
            statements.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Conclusion */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Conclusion</h2>
        <p className="text-lg mb-8">
          <strong className="text-blue-600">Conditional statements</strong> are fundamental for
          decision-making in JavaScript. They make your programs responsive and dynamic — adapting
          to user inputs and changing data efficiently.
        </p>

        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ConditionalStatements;
