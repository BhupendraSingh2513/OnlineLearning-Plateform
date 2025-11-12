import React from "react";

const MathLib = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      {/* MAIN CARD */}
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🧮 JavaScript Math Library
        </h1>
        <p className="text-lg mb-6 text-gray-800 text-center">
          The <strong className="text-blue-600">Math</strong> object in JavaScript provides
          mathematical constants and functions that help perform accurate calculations and data
          analysis in your code.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Common Math Methods */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Common Math Methods
        </h2>
        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          {[
            "Math.abs(x) - Returns the absolute value of x.",
            "Math.acos(x) - Returns the arccosine of x, in radians.",
            "Math.asin(x) - Returns the arcsine of x, in radians.",
            "Math.atan(x) - Returns the arctangent of x, in radians.",
            "Math.atan2(y, x) - Returns the arctangent of the quotient of its arguments.",
            "Math.ceil(x) - Rounds x up to the nearest integer.",
            "Math.cos(x) - Returns the cosine of x (x is in radians).",
            "Math.exp(x) - Returns eˣ, where e is Euler’s number.",
            "Math.floor(x) - Rounds x down to the nearest integer.",
            "Math.log(x) - Returns the natural logarithm (base e) of x.",
            "Math.max(...args) - Returns the largest of zero or more numbers.",
            "Math.min(...args) - Returns the smallest of zero or more numbers.",
            "Math.pow(base, exponent) - Returns base raised to the power of exponent.",
            "Math.random() - Returns a pseudo-random number between 0 and 1.",
            "Math.round(x) - Rounds x to the nearest integer.",
            "Math.sin(x) - Returns the sine of x (x is in radians).",
            "Math.sqrt(x) - Returns the square root of x.",
            "Math.tan(x) - Returns the tangent of x (x is in radians).",
          ].map((text, index) => (
            <li key={index} className="mb-1">
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
                {text.split(" - ")[0]}
              </code>{" "}
              {text.split(" - ")[1]}
            </li>
          ))}
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Example Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Example</h2>
        <pre className="bg-gray-100 text-[#1a5276] p-5 rounded-xl overflow-x-auto text-base shadow-inner mb-8">
{`let num = -5.7;
let absoluteValue = Math.abs(num);     // 5.7
let roundedValue = Math.round(num);    // -6
let randomValue = Math.random();       // Random number between 0 and 1
let powerValue = Math.pow(2, 3);       // 8
let squareRoot = Math.sqrt(16);        // 4

console.log("Absolute Value:", absoluteValue);
console.log("Rounded Value:", roundedValue);
console.log("Random Value:", randomValue);
console.log("2 to the power of 3:", powerValue);
console.log("Square Root of 16:", squareRoot);`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Summary
        </h2>
        <p className="text-lg mb-8">
          The <strong className="text-blue-600">Math</strong> object is an integral part of
          JavaScript — helping developers perform essential calculations, trigonometric operations,
          and random number generation for data science, graphics, and animations.
        </p>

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

export default MathLib;
