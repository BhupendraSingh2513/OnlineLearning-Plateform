import React from "react";

const Loops = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🔁 Loops in JavaScript
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-6">
          <strong className="text-blue-600">Loops</strong> in JavaScript allow you to execute a block of code multiple times. They are essential for
          automation, repetitive tasks, and efficient programming.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Section 1: Types of Loops */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Types of Loops</h2>
        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li>
            <strong className="text-blue-600">for loop:</strong> Used when the number of iterations is known.
          </li>
          <li>
            <strong className="text-blue-600">while loop:</strong> Used when the number of iterations depends on a condition.
          </li>
          <li>
            <strong className="text-blue-600">do...while loop:</strong> Executes code at least once before checking the condition.
          </li>
          <li>
            <strong className="text-blue-600">for...in loop:</strong> Iterates over the properties of an object.
          </li>
          <li>
            <strong className="text-blue-600">for...of loop:</strong> Iterates over iterable objects like arrays or strings.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section 2: Examples */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Examples of Loops</h2>

        {/* for loop */}
        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">for loop</h3>
        <pre className="bg-gray-100 text-[#d63384] p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`for (let i = 0; i < 5; i++) {
  console.log(i);
}`}
        </pre>

        {/* while loop */}
        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">while loop</h3>
        <pre className="bg-gray-100 text-[#d63384] p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`let i = 0;
while (i < 5) {
  console.log(i);
  i++;
}`}
        </pre>

        {/* do while loop */}
        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">do...while loop</h3>
        <pre className="bg-gray-100 text-[#d63384] p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`let i = 0;
do {
  console.log(i);
  i++;
} while (i < 5);`}
        </pre>

        {/* for...in loop */}
        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">for...in loop</h3>
        <p className="text-lg mb-3">
          Used to iterate over the keys of an object:
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`const obj = {a: 1, b: 2, c: 3};
for (const key in obj) {
  console.log(key + ": " + obj[key]);
}`}
        </pre>

        {/* for...of loop */}
        <h3 className="text-xl font-semibold text-[#1a5276] mb-2">for...of loop</h3>
        <p className="text-lg mb-3">
          Used to iterate over values in iterable objects like arrays or strings:
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-4 rounded-lg overflow-x-auto text-sm mb-6">
{`const arr = [10, 20, 30];
for (const value of arr) {
  console.log(value);
}`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section 3: Map Example */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Using new Map() in JavaScript</h2>
        <p className="text-lg mb-4">
          The <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">Map</code> object in JavaScript allows storing key-value pairs where both
          keys and values can be of any type.
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-4 rounded-lg overflow-x-auto text-sm mb-8">
{`const myMap = new Map();
myMap.set('name', 'John');
myMap.set('age', 30);
myMap.set(1, 'one');

console.log(myMap);
console.log(myMap.get('name')); // Output: John
console.log(myMap.size); // Output: 3
myMap.delete(1);
console.log(myMap.has('age')); // true
myMap.clear();`}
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

export default Loops;
