import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const HigherOrderFunctions = () => {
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
        {/* Header */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-8 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          ⚙️ Higher Order Functions in JavaScript
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-6">
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Higher-order functions
          </strong>{" "}
          are functions that take other functions as arguments or return them.
          They form the core of{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            functional programming
          </strong>{" "}
          in JavaScript.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Examples Section */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Examples
        </h2>

        {/* 1st Example */}
        <h3 className="text-xl font-semibold mb-2 text-blue-500">
          1️⃣ Functions as First-Class Citizens
        </h3>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-6">
{`function greet(name) {
  return "Hello, " + name;
}

function processUserInput(callback) {
  var name = prompt("Please enter your name.");
  alert(callback(name));
}

processUserInput(greet);`}
        </pre>

        {/* 2nd Example */}
        <h3 className="text-xl font-semibold mb-2 text-blue-500">
          2️⃣ Array Methods
        </h3>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-6">
{`const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
const filtered = numbers.filter(num => num > 2);`}
        </pre>

        {/* 3rd Example */}
        <h3 className="text-xl font-semibold mb-2 text-blue-500">
          3️⃣ Returning Functions (Closure)
        </h3>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto mb-6">
{`function makeCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

const counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Methods Section */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Higher Order Methods
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>forEach()</strong> – Performs an action for each element.</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>filter()</strong> – Filters array based on condition.</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>map()</strong> – Creates a new transformed array.</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>reduce()</strong> – Calculates a single result value.</li>
        </ul>

        {/* Code Output Sections */}
        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* forEach */}
        <h2 className="text-2xl font-semibold mb-3 text-blue-400">🔹 .forEach()</h2>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto mb-8">
{`const arr = [1, 2, 3, 4, 5];
arr.forEach(element => console.log(element));`}
        </pre>

        {/* filter */}
        <h2 className="text-2xl font-semibold mb-3 text-blue-400">🔹 .filter()</h2>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto mb-8">
{`const numbers = [1, 2, 3, 4, 5];
const even = numbers.filter(num => num % 2 === 0);
console.log(even); // [2,4]`}
        </pre>

        {/* map */}
        <h2 className="text-2xl font-semibold mb-3 text-blue-400">🔹 .map()</h2>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto mb-8">
{`const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map(num => num * num);
console.log(squared);`}
        </pre>

        {/* reduce */}
        <h2 className="text-2xl font-semibold mb-3 text-blue-400">🔹 .reduce()</h2>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto mb-8">
{`const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((acc, cur) => acc + cur, 0);
console.log(sum);`}
        </pre>

        {/* Chaining */}
        <h2 className="text-2xl font-semibold mb-3 text-blue-400">🔹 Method Chaining</h2>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto mb-8">
{`const result = [1, 2, 3, 4, 5]
  .map(n => n * 2)
  .filter(n => n > 5);
console.log(result); // [6,8,10]`}
        </pre>

        {/* Summary */}
        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Comparison Summary
        </h2>
        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>map()</strong> → Returns new array</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>filter()</strong> → Returns filtered values</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>reduce()</strong> → Returns a single value</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>forEach()</strong> → Returns undefined ❌</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-sm mt-10">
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

export default HigherOrderFunctions;
