import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Loops = () => {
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
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          🔁 Loops in JavaScript
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-6">
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Loops
          </strong>{" "}
          allow repeated execution of a block of code — useful for automation and iterations.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Section 1 */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Types of Loops
        </h2>
        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>for:</strong> Known number of iterations.</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>while:</strong> Runs until a condition becomes false.</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>do...while:</strong> Executes at least once.</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>for...in:</strong> Iterates object keys.</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>for...of:</strong> Iterates iterable values.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Examples */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Examples of Loops
        </h2>

        {/* for loop */}
        <h3 className="text-xl font-semibold text-blue-500 mb-2">for loop</h3>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm mb-6 overflow-x-auto">
{`for (let i = 0; i < 5; i++) {
  console.log(i);
}`}
        </pre>

        {/* while loop */}
        <h3 className="text-xl font-semibold text-blue-500 mb-2">while loop</h3>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm mb-6 overflow-x-auto">
{`let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}`}
        </pre>

        {/* do...while loop */}
        <h3 className="text-xl font-semibold text-blue-500 mb-2">do...while loop</h3>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm mb-6 overflow-x-auto">
{`let i = 0;
do {
  console.log(i);
  i++;
} while (i < 5);`}
        </pre>

        {/* for...in loop */}
        <h3 className="text-xl font-semibold text-blue-500 mb-2">for...in loop</h3>
        <p className="text-lg mb-3">
          Iterates over object keys:
        </p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm mb-6 overflow-x-auto">
{`const obj = {a: 1, b: 2, c: 3};
for (const key in obj) {
  console.log(key + ": " + obj[key]);
}`}
        </pre>

        {/* for...of loop */}
        <h3 className="text-xl font-semibold text-blue-500 mb-2">for...of loop</h3>
        <p className="text-lg mb-3">Iterates over array/string values:</p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm mb-6 overflow-x-auto">
{`const arr = [10, 20, 30];
for (const value of arr) {
  console.log(value);
}`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Map Example */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Using Map() in JavaScript
        </h2>
        <p className="text-lg mb-4">
          <code className="bg-gray-700 text-red-500 px-2 py-0.5 rounded">Map</code> stores key-value pairs, with keys of any type.
        </p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-sm mb-8 overflow-x-auto">
{`const myMap = new Map();
myMap.set('name', 'John');
myMap.set('age', 30);
myMap.set(1, 'one');

console.log(myMap);
console.log(myMap.get('name')); // John
console.log(myMap.size); // 3
myMap.delete(1);
console.log(myMap.has('age')); // true
myMap.clear();`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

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

export default Loops;
