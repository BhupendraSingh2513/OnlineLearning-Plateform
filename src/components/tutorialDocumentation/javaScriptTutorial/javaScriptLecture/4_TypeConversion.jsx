import React from "react";

const TypeConversion = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      {/* Main Card */}
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🔢 Data-Type Conversion in JavaScript
        </h1>

        {/* Introduction Paragraph */}
        <p className="text-lg mb-4">
          This page demonstrates various{" "}
          <strong className="text-blue-600">data-type conversions</strong> in JavaScript,
          including both{" "}
          <strong className="text-blue-600">explicit</strong> and{" "}
          <strong className="text-blue-600">implicit</strong> conversions.
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>String to Number</li>
          <li>Number to String</li>
          <li>Boolean to Number</li>
          <li>Number to Boolean</li>
          <li>String to Boolean</li>
          <li>Implicit Conversions</li>
          <li>Special and Edge Cases</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Conversion Types */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Types of Conversions
        </h2>

        <ol className="list-decimal list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">String to Number:</strong> Using{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">Number()</code> or unary{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">+</code> operator.
          </li>
          <li>
            <strong className="text-blue-600">Number to String:</strong> Using{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">String()</code> or{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">toString()</code> method.
          </li>
          <li>
            <strong className="text-blue-600">Boolean to Number:</strong>{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">true → 1</code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">false → 0</code>.
          </li>
          <li>
            <strong className="text-blue-600">Number to Boolean:</strong> Falsy values:{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">0, NaN, null, undefined, ""</code>; everything else is{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">true</code>.
          </li>
          <li>
            <strong className="text-blue-600">String to Boolean:</strong> Empty string →{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">false</code>, non-empty →{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">true</code>.
          </li>
          <li>
            <strong className="text-blue-600">Implicit Conversions:</strong> Automatic type conversions during operations.
          </li>
          <li>
            <strong className="text-blue-600">Special Cases:</strong>{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">null</code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">undefined</code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">NaN</code>, arrays, and objects.
          </li>
        </ol>

        <hr className="border-gray-300 my-8" />

        {/* Example Code Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example Code
        </h2>

        <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl mb-8 text-[15px] overflow-x-auto shadow-inner">
          <code>
{`// String to Number
let str = "123";
let num = Number(str);
console.log(num); // 123

// Number to String
let n = 456;
let s = String(n);
console.log(s); // "456"

// Boolean to Number
console.log(Number(true));  // 1
console.log(Number(false)); // 0

// Number to Boolean
console.log(Boolean(0));  // false
console.log(Boolean(42)); // true

// String to Boolean
console.log(Boolean(""));      // false
console.log(Boolean("Hello")); // true

// Implicit Conversion
console.log("5" * 2);     // 10
console.log(5 + " apples"); // "5 apples"

// Special Cases
console.log(Number("")); // 0
console.log(Boolean([])); // true
console.log(String({}));  // "[object Object]"`}
          </code>
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Try It Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Try It Yourself!
        </h2>
        <p className="text-lg mb-8">
          Open your browser console (
          <kbd className="bg-gray-200 px-2 py-0.5 rounded text-sm">F12 → Console</kbd>)
          to view output from the examples above.
        </p>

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

export default TypeConversion;
