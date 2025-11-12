import React from "react";

const HigherOrderFunctions = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-8">
          ⚙️ Higher Order Functions in JavaScript
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-6">
          <strong className="text-blue-600">Higher-order functions</strong> are functions that can take other
          functions as arguments or return them as output. They are a fundamental
          part of <strong className="text-blue-600">functional programming</strong>, enabling cleaner,
          reusable, and more abstract code.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Examples */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">🔹 Examples</h2>

        <h3 className="text-xl text-[#1a5276] font-semibold mb-2">
          1️⃣ Functions as First-Class Citizens
        </h3>
        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg overflow-x-auto mb-6">
{`function greet(name) {
  return "Hello, " + name;
}

function processUserInput(callback) {
  var name = prompt("Please enter your name.");
  alert(callback(name));
}

processUserInput(greet);`}
        </pre>

        <h3 className="text-xl text-[#1a5276] font-semibold mb-2">2️⃣ Array Methods</h3>
        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg overflow-x-auto mb-6">
{`const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
const filtered = numbers.filter(num => num > 2);`}
        </pre>

        <h3 className="text-xl text-[#1a5276] font-semibold mb-2">3️⃣ Returning Functions</h3>
        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg overflow-x-auto mb-6">
{`function makeCounter() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
}

const counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Common Higher Order Functions */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Common Higher Order Functions
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">forEach()</strong> – Executes a function once per array element.
          </li>
          <li>
            <strong className="text-blue-600">filter()</strong> – Filters elements based on a condition.
          </li>
          <li>
            <strong className="text-blue-600">map()</strong> – Transforms each element in an array.
          </li>
          <li>
            <strong className="text-blue-600">reduce()</strong> – Reduces an array to a single cumulative value.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* forEach */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 .forEach()</h2>
        <p className="text-lg mb-4">
          The <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">forEach()</code> method executes a function
          for each array element but does not return anything.
        </p>
        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg overflow-x-auto mb-6">
{`const arr = [1, 2, 3, 4, 5];
arr.forEach(element => console.log(element));`}
        </pre>

        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg overflow-x-auto mb-8">
{`const fruits = ['apple', 'banana', 'cherry'];
fruits.forEach((fruit, index) => console.log(index + ': ' + fruit));`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* filter */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 .filter()</h2>
        <p className="text-lg mb-4">
          The <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">filter()</code> method creates a new array
          with elements that pass a given test.
        </p>
        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg overflow-x-auto mb-8">
{`const numbers = [1, 2, 3, 4, 5];
const even = numbers.filter(num => num % 2 === 0);
console.log(even); // [2, 4]`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* map */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 .map()</h2>
        <p className="text-lg mb-4">
          The <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">map()</code> method returns a new array with
          the results of calling a function for every element.
        </p>
        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg overflow-x-auto mb-8">
{`const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map(num => num * num);
console.log(squared); // [1, 4, 9, 16, 25]`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* reduce */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 .reduce()</h2>
        <p className="text-lg mb-4">
          The <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">reduce()</code> method executes a reducer
          function on each element of the array, resulting in a single output value.
        </p>
        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg overflow-x-auto mb-8">
{`const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce((acc, cur) => acc + cur, 0);
console.log(sum); // 15`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Chaining */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Chaining Methods</h2>
        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg overflow-x-auto mb-8">
{`const result = [1, 2, 3, 4, 5]
  .map(num => num * 2)
  .filter(num => num > 5);
console.log(result); // [6, 8, 10]`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Comparison Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">🔹 Comparison Summary</h2>
        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li><strong className="text-blue-600">map()</strong> – Returns new transformed array ✅</li>
          <li><strong className="text-blue-600">filter()</strong> – Returns filtered array ✅</li>
          <li><strong className="text-blue-600">reduce()</strong> – Returns single value ✅</li>
          <li><strong className="text-blue-600">forEach()</strong> – No return ❌</li>
        </ul>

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

export default HigherOrderFunctions;
