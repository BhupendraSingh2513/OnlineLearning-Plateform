import React from "react";
import stack from "../../../../../src/assets/stack.png"; // path relative to this file

const MemoryAllocation = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      {/* Card Container */}
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          💾 Memory Allocation in JavaScript
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In JavaScript, memory allocation is managed automatically through a process called{" "}
          <strong className="text-blue-600">garbage collection</strong>. When you create variables, objects, or functions, memory is
          allocated to store these values. JavaScript uses a combination of{" "}
          <strong className="text-blue-600">stack</strong> and{" "}
          <strong className="text-blue-600">heap</strong> memory to manage data efficiently.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Stack Memory */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Stack Memory (Stores Actual Copy)</h2>
        <p className="text-lg mb-4">
          Stack memory is used for storing <strong className="text-blue-600">primitive data types</strong> such as numbers, strings,
          and booleans, as well as function calls. It follows a{" "}
          <strong className="text-blue-600">Last In, First Out (LIFO)</strong> structure — meaning the last item added is the first to
          be removed. Stack memory is fast and efficient but limited in size.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Heap Memory */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Heap Memory (Stores References)</h2>
        <p className="text-lg mb-4">
          Heap memory is used for <strong className="text-blue-600">non-primitive data types</strong> like objects and arrays.
          It supports <strong className="text-blue-600">dynamic allocation</strong>, allowing memory to be used flexibly.
          While it’s larger than stack memory, it’s slower to access.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Garbage Collection */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Garbage Collection</h2>
        <p className="text-lg mb-4">
          JavaScript automatically manages memory through{" "}
          <strong className="text-blue-600">garbage collection</strong>. When an object or variable is no longer referenced,
          it becomes “garbage,” and the garbage collector reclaims that memory — preventing memory leaks and improving performance.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Best Practices */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Best Practices for Memory Management</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Avoid unnecessary global variables.</li>
          <li>Use local variables whenever possible.</li>
          <li>
            Set unused objects to{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">null</code> to help garbage collection.
          </li>
          <li>Avoid circular references between objects.</li>
          <li>Clean up large data structures when not needed.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <p className="text-lg mb-8">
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

        <hr className="border-gray-300 my-8" />

        {/* Example */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Example</h2>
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

        <hr className="border-gray-300 my-8" />

        {/* Footer */}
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

export default MemoryAllocation;
