import React from "react";

const ES6Features = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚙️ ES6 (ECMAScript 2015) Features in JavaScript
        </h1>

        <p className="text-lg mb-4">
          <strong className="text-blue-600">ES6 (ECMAScript 2015)</strong> is a
          major update to JavaScript that introduced modern syntax and powerful
          features to make code more efficient, clean, and developer-friendly.
        </p>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📘 Key ES6 Features
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Let & Const (Block Scope Variables)</li>
          <li>Template Literals</li>
          <li>Arrow Functions</li>
          <li>Default Parameters</li>
          <li>Destructuring Assignment</li>
          <li>Spread & Rest Operators</li>
          <li>Classes</li>
          <li>Modules (Import/Export)</li>
          <li>Promises</li>
          <li>Enhanced Object Literals</li>
        </ul>

        {/* 1️⃣ Let & Const */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          1️⃣ Let and Const
        </h2>
        <p className="text-lg mb-4">
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            let
          </code>{" "}
          and{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            const
          </code>{" "}
          provide block-scoped variable declarations, preventing common
          redeclaration bugs seen with{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            var
          </code>
          .
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`let name = "Bhupendra";
const age = 22;

name = "Singh"; // Allowed
// age = 25; ❌ Error: const cannot be reassigned

console.log(name, age);`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 2️⃣ Template Literals */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          2️⃣ Template Literals
        </h2>
        <p className="text-lg mb-4">
          Allow embedding expressions inside strings using backticks{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            {` \``}
          </code>
          .
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`let name = "Bhupendra";
let message = \`Hello, \${name}! Welcome to ES6.\`;
console.log(message);`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 3️⃣ Arrow Functions */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          3️⃣ Arrow Functions
        </h2>
        <p className="text-lg mb-4">
          Provide a shorter function syntax and automatically bind{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            this
          </code>{" "}
          context.
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`const greet = (name) => \`Hello, \${name}!\`;
console.log(greet("Bhupendra"));`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 4️⃣ Default Parameters */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          4️⃣ Default Parameters
        </h2>
        <p className="text-lg mb-4">
          Set default values for function parameters when no argument is
          provided.
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`function greet(name = "User") {
  return \`Welcome, \${name}!\`;
}

console.log(greet());
console.log(greet("Bhupendra"));`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 5️⃣ Destructuring */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          5️⃣ Destructuring Assignment
        </h2>
        <p className="text-lg mb-4">
          Extract values from objects or arrays into variables easily.
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`const user = { name: "Bhupendra", age: 22 };
const { name, age } = user;

console.log(name, age);`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 6️⃣ Spread & Rest */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          6️⃣ Spread & Rest Operators
        </h2>
        <p className="text-lg mb-4">
          The{" "}
          <strong className="text-blue-600">Spread operator (...)</strong>{" "}
          expands elements, while the{" "}
          <strong className="text-blue-600">Rest operator (...)</strong>{" "}
          combines multiple arguments.
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`// Spread
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2);

// Rest
function sum(...nums) {
  return nums.reduce((a, b) => a + b);
}
console.log(sum(1, 2, 3));`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 7️⃣ Classes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">7️⃣ Classes</h2>
        <p className="text-lg mb-4">
          Provide a structured way to define blueprints for objects and
          inheritance.
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    console.log(\`Hello, my name is \${this.name}\`);
  }
}

const user = new Person("Bhupendra", 22);
user.greet();`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 8️⃣ Modules */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          8️⃣ Modules (Import/Export)
        </h2>
        <p className="text-lg mb-4">
          Helps split your code into multiple files for better reusability and
          organization.
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from './math.js';
console.log(add(5, 10));`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 9️⃣ Promises */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">9️⃣ Promises</h2>
        <p className="text-lg mb-4">
          Simplify asynchronous operations like API calls and data fetching.
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`const promise = new Promise((resolve, reject) => {
  let success = true;
  success ? resolve("Data loaded") : reject("Error loading data");
});

promise
  .then(msg => console.log(msg))
  .catch(err => console.error(err));`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Summary Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary Table
        </h2>
        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Feature</th>
              <th className="border border-gray-300 p-2">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">let & const</td>
              <td className="border p-2">Block scoped variables</td>
            </tr>
            <tr>
              <td className="border p-2">Arrow Functions</td>
              <td className="border p-2">Shorter function syntax</td>
            </tr>
            <tr>
              <td className="border p-2">Destructuring</td>
              <td className="border p-2">Extract values easily</td>
            </tr>
            <tr>
              <td className="border p-2">Modules</td>
              <td className="border p-2">Reusable modular code</td>
            </tr>
            <tr>
              <td className="border p-2">Promises</td>
              <td className="border p-2">Handle async tasks</td>
            </tr>
          </tbody>
        </table>

        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600">Upload Date:</strong> November
            2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ES6Features;
