import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Arrays = () => {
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
          📘 Arrays in JavaScript
        </h1>

        <p
          className={`text-lg mb-4 ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          An{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            Array
          </strong>{" "}
          is a special variable that can hold more than one value at a time.
          Arrays are used to store multiple values in a single variable, which
          makes them essential for managing lists of data efficiently.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example Section */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example
        </h2>
        <pre
          className={`p-4 rounded-md text-sm sm:text-base mb-6 overflow-x-auto ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >
{`const fruits = ["Apple", "Banana", "Mango"];
let numbers = [1, 2, 3, 4, 5];
var mixed = ["Hello", 42, true, null];`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Methods Section */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Array Methods
        </h2>
        <ul
          className={`list-disc list-inside ml-4 mb-6 text-lg ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          {[
            "push() – Adds elements to the end",
            "pop() – Removes the last element",
            "shift() – Removes the first element",
            "unshift() – Adds elements to the beginning",
            "splice() – Adds/removes elements anywhere",
            "slice() – Copies part of an array",
            "forEach() – Loops through each item",
            "map() – Transforms items into a new array",
            "filter() – Filters items based on a condition",
            "reduce() – Reduces array to a single value",
          ].map((method, i) => (
            <li key={i}>
              <code
                className={`px-2 py-0.5 rounded ${
                  darkMode
                    ? "bg-gray-700 text-red-400"
                    : "bg-gray-100 text-red-600"
                }`}
              >
                {method}
              </code>
            </li>
          ))}
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Slice vs Splice */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Slice vs Splice
        </h2>
        <pre
          className={`p-4 rounded-md text-sm sm:text-base mb-6 overflow-x-auto ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >
{`// slice() – returns a new array, original remains unchanged
const fruits = ["Apple", "Banana", "Mango", "Orange"];
const citrus = fruits.slice(1, 3); 
console.log(citrus); // ["Banana", "Mango"]

// splice() – modifies original array
fruits.splice(1, 2, "Grapes");
console.log(fruits); // ["Apple", "Grapes", "Orange"]`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Advanced Features */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Advanced Array Features
        </h2>
        <pre
          className={`p-4 rounded-md text-sm sm:text-base mb-6 overflow-x-auto ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >
{`// Spread Operator (...)
const arr1 = [1,2,3];
const arr2 = [4,5,6];
const merged = [...arr1, ...arr2];
console.log(merged); // [1,2,3,4,5,6]

// flat() – Flattens nested arrays
const nested = [1, [2, [3, [4]]]];
console.log(nested.flat(Infinity)); // [1,2,3,4]

// Array.from() – Converts string or iterable to array
console.log(Array.from("BHUPENDRA")); 
// ['B','H','U','P','E','N','D','R','A']

// Array.of() – Creates array from individual values
const nums = Array.of(10, 20, 30, 40);
console.log(nums); // [10, 20, 30, 40]`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Interview Questions */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Interview Questions
        </h2>
        <pre
          className={`p-4 rounded-md text-sm sm:text-base mb-6 overflow-x-auto ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >
{`// includes() – checks if value exists
console.log(["Apple","Banana"].includes("Banana")); // true

// indexOf() – gets index of value
console.log(["Apple","Banana"].indexOf("Banana")); // 1

// sort() – sorts array alphabetically or numerically
console.log([3,1,4,2].sort()); // [1,2,3,4]

// reverse() – reverses array order
console.log(["A","B","C"].reverse()); // ["C","B","A"]`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Output Section */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example Output in Console
        </h2>
        <p
          className={`text-lg mb-8 ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          Open your browser console (
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            F12 → Console
          </strong>
          ) to see live results of these methods in action.
        </p>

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

export default Arrays;
