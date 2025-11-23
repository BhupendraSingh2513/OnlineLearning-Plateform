import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";
import stack from "../../../../../src/assets/stack.png"; // path relative to this file

const MemoryAllocation = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      {/* Card Container */}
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
          💾 Memory Allocation in JavaScript
        </h1>

        {/* Introduction */}
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          In JavaScript, memory allocation is managed automatically through a process called{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>garbage collection</strong>. When you create variables, objects, or functions, memory is
          allocated to store these values. JavaScript uses a combination of{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>stack</strong> and{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>heap</strong> memory to manage data efficiently.
        </p>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Stack Memory */}
        <h2
          className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Stack Memory (Stores Actual Copy)
        </h2>
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          Stack memory is used for storing <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>primitive data types</strong> such as numbers, strings,
          and booleans, as well as function calls. It follows a{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Last In, First Out (LIFO)</strong> structure — meaning the last item added is the first to
          be removed. Stack memory is fast and efficient but limited in size.
        </p>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Heap Memory */}
        <h2
          className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Heap Memory (Stores References)
        </h2>
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          Heap memory is used for <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>non-primitive data types</strong> like objects and arrays.
          It supports <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>dynamic allocation</strong>, allowing memory to be used flexibly.
          While it’s larger than stack memory, it’s slower to access.
        </p>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Garbage Collection */}
        <h2
          className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Garbage Collection
        </h2>
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          JavaScript automatically manages memory through{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>garbage collection</strong>. When an object or variable is no longer referenced,
          it becomes “garbage,” and the garbage collector reclaims that memory — preventing memory leaks and improving performance.
        </p>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Best Practices */}
        <h2
          className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Best Practices for Memory Management
        </h2>
        <ul className={`list-disc list-inside ml-4 mb-6 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>Avoid unnecessary global variables.</li>
          <li>Use local variables whenever possible.</li>
          <li>
            Set unused objects to{" "}
            <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1.5 py-0.5 rounded">null</code> to help garbage collection.
          </li>
          <li>Avoid circular references between objects.</li>
          <li>Clean up large data structures when not needed.</li>
        </ul>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Summary */}
        <p className={`text-lg mb-8 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          By understanding how memory allocation works and following these best practices, you can write efficient and
          memory-optimized JavaScript programs.
        </p>

        {/* Image */}
        <div className="flex justify-center mb-10">
          <img
            src={stack}
            alt="Memory Allocation in JavaScript (Stack and Heap Memory)"
            className="rounded-xl shadow-lg w-full sm:w-4/5 md:w-3/5"
          />
        </div>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* Example */}
        <h2
          className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example
        </h2>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-[15px] overflow-x-auto shadow-md mb-8">
          <code>
{`let name = "Alice"; // Stack memory
let anotherName = name;
console.log(name); // "Alice"
console.log(anotherName); // "Alice"

name = "Bob"; // new copy in stack
console.log(name); // "Bob"
console.log(anotherName); // "Alice"

let obj1 = { key: "value" }; // Heap memory
let obj2 = obj1;
console.log(obj1); // { key: "value" }
console.log(obj2); // { key: "value" }

obj1.key = "newValue";
console.log(obj1); // { key: "newValue" }
console.log(obj2); // { key: "newValue" }`}
          </code>
        </pre>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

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

export default MemoryAllocation;
