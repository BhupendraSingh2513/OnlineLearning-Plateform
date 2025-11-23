import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Functions = () => {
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
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          ⚙️ JavaScript Functions - Complete Notes
        </h1>

        {/* --- What is a Function --- */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 What is a Function?
        </h2>
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          A <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>function</strong> is a block of code designed to perform a specific task.
          It runs when it is <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>called</strong> or{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>invoked</strong>.
        </p>

        {/* --- Defining a Function --- */}
        <h2
          className={`text-2xl font-semibold mt-10 mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Defining a Function
        </h2>
        <pre
          className={`rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-900 text-gray-100"
          }`}
        >
{`function greet() {
  console.log("Hello, World!");
}`}
        </pre>

        {/* --- Calling a Function --- */}
        <h2
          className={`text-2xl font-semibold mt-10 mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Calling a Function
        </h2>
        <pre
          className={`rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-900 text-gray-100"
          }`}
        >
{`greet(); // Output: Hello, World!`}
        </pre>

        {/* --- Function with Parameters --- */}
        <h2
          className={`text-2xl font-semibold mt-10 mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Function with Parameters
        </h2>
        <pre
          className={`rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-900 text-gray-100"
          }`}
        >
{`function add(a, b) {
  return a + b;
}

console.log(add(5, 10)); // 15`}
        </pre>

        {/* --- Arrow Functions --- */}
        <h2
          className={`text-2xl font-semibold mt-10 mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Arrow Functions
        </h2>
        <pre
          className={`rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-900 text-gray-100"
          }`}
        >
{`const multiply = (x, y) => x * y;
console.log(multiply(4, 5)); // 20`}
        </pre>

        {/* --- Default and Rest Parameters --- */}
        <h2
          className={`text-2xl font-semibold mt-10 mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Default & Rest Parameters
        </h2>
        <pre
          className={`rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-900 text-gray-100"
          }`}
        >
{`function multiply(a, b = 1) {
  return a * b;
}

function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}`}
        </pre>

        {/* --- this Keyword --- */}
        <h2
          className={`text-2xl font-semibold mt-10 mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 this Keyword in Functions
        </h2>
        <pre
          className={`rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-4 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-900 text-gray-100"
          }`}
        >
{`const obj = {
  value: 42,
  regular: function() {
    console.log(this.value);
  },
  arrow: () => {
    console.log(this.value);
  }
};

obj.regular(); // 42
obj.arrow();   // undefined`}
        </pre>

        <div
          className={`rounded-md p-4 mb-6 border-l-4 ${
            darkMode ? "bg-gray-700 border-blue-400" : "bg-[#e3f2fd] border-[#1a5276]"
          }`}
        >
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Note:</strong> Arrow functions do not have their own{" "}
          <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">this</code> — 
          they inherit it from the surrounding scope.
        </div>

        {/* --- Function Hoisting --- */}
        <h2
          className={`text-2xl font-semibold mt-10 mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Function Hoisting
        </h2>
        <pre
          className={`rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-900 text-gray-100"
          }`}
        >
{`sayHello(); // Works due to hoisting

function sayHello() {
  console.log("Hello!");
}`}
        </pre>

        {/* --- Passing Objects and Arrays --- */}
        <h2
          className={`text-2xl font-semibold mt-10 mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Passing Objects and Arrays
        </h2>
        <pre
          className={`rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-900 text-gray-100"
          }`}
        >
{`const person = { name: "Alice", age: 25 };
function greet({ name, age }) {
  console.log(\`Hi, I'm \${name} and I'm \${age}.\`);
}

const numbers = [1, 2, 3];
function sumArray(arr) {
  return arr.reduce((a, b) => a + b, 0);
}`}
        </pre>

        {/* --- Higher Order and Callback --- */}
        <h2
          className={`text-2xl font-semibold mt-10 mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Higher-Order & Callback Functions
        </h2>
        <pre
          className={`rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-4 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-900 text-gray-100"
          }`}
        >
{`function higherOrder(fn) {
  fn();
}

function callback() {
  console.log("Callback executed");
}

higherOrder(callback);`}
        </pre>

        <div
          className={`rounded-md p-4 mb-6 border-l-4 ${
            darkMode ? "bg-gray-700 border-blue-400" : "bg-[#e3f2fd] border-[#1a5276]"
          }`}
        >
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Real-World Use:</strong> Higher-order functions like{" "}
          <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">map()</code>,{" "}
          <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">filter()</code>, and{" "}
          <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">reduce()</code> 
          rely on callbacks to process data efficiently.
        </div>

        {/* --- Key Takeaway --- */}
        <h2
          className={`text-2xl font-semibold mt-10 mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Key Takeaways
        </h2>

        <ul
          className={`list-disc list-inside ml-4 mb-6 text-lg ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          <li>
            Use <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">function</code> for reusable tasks.
          </li>
          <li>
            Use <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">{"=>"}</code> for concise logic or callbacks.
          </li>
          <li>
            Understand how <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">this</code> behaves differently.
          </li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        <footer
          className={`text-center text-sm mt-10 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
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

export default Functions;
