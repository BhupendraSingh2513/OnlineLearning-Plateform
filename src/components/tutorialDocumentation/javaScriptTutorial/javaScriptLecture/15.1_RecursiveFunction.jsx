import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const RecursiveFunction = () => {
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
          🔁 Recursive Function in JavaScript
        </h1>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          A <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>recursive function</strong> is a function that{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>calls itself</strong> until a specific condition
          (called the <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>base case</strong>) is met.  
          It’s commonly used for tasks that can be divided into smaller, similar sub-tasks.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Syntax */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>📘 Syntax</h2>
        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto ${
            darkMode ? "bg-gray-900 text-pink-400" : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`function functionName(parameters) {
  if (baseCondition) {
    return result;
  } else {
    return functionName(modifiedParameter);
  }
}`}
        </pre>

        <p className={`text-lg mb-8 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          ✅ The recursion continues until the <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>base condition</strong> becomes true.  
          Without it, the function will call itself infinitely (causing a <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>stack overflow error</strong>).
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example 1 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>1️⃣ Example: Factorial</h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          The factorial of a number (<code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">n!</code>)
          multiplies all positive integers up to that number.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto ${
            darkMode ? "bg-gray-900 text-pink-400" : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`function factorial(n) {
  if (n === 1) {
    return 1;
  } else {
    return n * factorial(n - 1);
  }
}

console.log(factorial(5)); // Output: 120`}
        </pre>

        <p className={`text-lg mb-8 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          🔹 Used in mathematics, permutations, combinatorics.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example 2 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>2️⃣ Countdown</h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto ${
            darkMode ? "bg-gray-900 text-pink-400" : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`function countdown(number) {
  if (number === 0) {
    console.log("Time up!");
  } else {
    console.log(number);
    countdown(number - 1);
  }
}

countdown(5);`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example 3 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>3️⃣ Sum of Array (Recursive)</h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto ${
            darkMode ? "bg-gray-900 text-pink-400" : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`function sumArray(arr, index = 0) {
  if (index === arr.length) return 0;
  return arr[index] + sumArray(arr, index + 1);
}

console.log(sumArray([2,4,6,8])); // 20`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example 4 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>4️⃣ Fibonacci Series</h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto ${
            darkMode ? "bg-gray-900 text-pink-400" : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n-1) + fibonacci(n-2);
}

console.log(fibonacci(6)); // 8`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Key Points */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>✅ Key Points</h2>

        <ul className={`list-disc list-inside ml-4 mb-8 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>Recursion requires a base case.</li>
          <li>Used for repetitive tasks broken into smaller subproblems.</li>
          <li>Common in algorithms: trees, searching, Fibonacci, factorial.</li>
        </ul>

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

export default RecursiveFunction;
