import React from "react";

const Number = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🔢 JavaScript Numbers
        </h1>

        <p className="text-lg mb-4">
          In JavaScript, there is only{" "}
          <strong className="text-blue-600">one type of number</strong>. It can
          represent both <strong className="text-blue-600">integer</strong> and{" "}
          <strong className="text-blue-600">floating-point</strong> values.
          Numbers in JavaScript follow the{" "}
          <strong className="text-blue-600">
            IEEE 754 double-precision standard
          </strong>, meaning they are all stored in a 64-bit floating-point
          format.
        </p>

        <p className="text-lg mb-8">
          JavaScript numbers can also represent special values like{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            Infinity
          </code>
          ,{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            -Infinity
          </code>{" "}
          and{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            NaN
          </code>{" "}
          (Not-a-Number).
        </p>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🧠 Example
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 mb-8 text-[15px] overflow-x-auto">
          <code>{`let a = 42;       // Integer
let b = 3.14;     // Floating-point number
let c = 1e6;      // Exponential notation (1 * 10^6)
let d = -Infinity; // Negative infinity
let e = NaN;       // Not a Number`}</code>
        </pre>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 JavaScript Number Facts
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">Number.MAX_VALUE:</strong> Largest
            possible number in JavaScript.
          </li>
          <li>
            <strong className="text-blue-600">Number.MIN_VALUE:</strong>{" "}
            Smallest possible positive number.
          </li>
          <li>
            <strong className="text-blue-600">Number.POSITIVE_INFINITY:</strong>{" "}
            Represents infinity.
          </li>
          <li>
            <strong className="text-blue-600">Number.NEGATIVE_INFINITY:</strong>{" "}
            Represents negative infinity.
          </li>
          <li>
            <strong className="text-blue-600">Number.NaN:</strong> Represents
            “Not a Number”.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Common Number Methods
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              Number.isInteger()
            </code>{" "}
            → Checks if a value is an integer.
          </li>
          <li>
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              Number.parseFloat()
            </code>{" "}
            → Converts a string to a floating-point number.
          </li>
          <li>
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              Number.parseInt()
            </code>{" "}
            → Converts a string to an integer.
          </li>
          <li>
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              toFixed()
            </code>{" "}
            → Rounds number to fixed decimals.
          </li>
          <li>
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              toPrecision()
            </code>{" "}
            → Rounds number to given precision.
          </li>
          <li>
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              toString()
            </code>{" "}
            → Converts number to string.
          </li>
          <li>
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              valueOf()
            </code>{" "}
            → Returns primitive number value.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Type Conversion
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 mb-8 text-[15px] overflow-x-auto">
          <code>{`Number("123");     // 123
Number("123.45");  // 123.45
Number("abc");     // NaN
parseInt("100px"); // 100
parseFloat("10.5kg"); // 10.5`}</code>
        </pre>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Number Object vs Primitive
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 mb-8 text-[15px] overflow-x-auto">
          <code>{`let x = 10;             // primitive
let y = new Number(10);  // object

console.log(typeof x); // "number"
console.log(typeof y); // "object"`}</code>
        </pre>

        <p className="text-lg mb-8">
          Avoid using{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            new Number()
          </code>{" "}
          as it creates an object instead of a primitive, which may cause
          unexpected results.
        </p>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🚀 Key Takeaways
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            JavaScript uses a single{" "}
            <strong className="text-blue-600">number type</strong>.
          </li>
          <li>
            Follows the{" "}
            <strong className="text-blue-600">
              IEEE 754 double precision
            </strong>{" "}
            standard.
          </li>
          <li>
            Supports <strong>integer</strong>, <strong>float</strong>,{" "}
            <strong>NaN</strong>, and <strong>Infinity</strong>.
          </li>
          <li>
            Provides built-in methods for formatting, rounding, and conversion.
          </li>
          <li>
            Avoid{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              new Number()
            </code>{" "}
            — prefer primitive numbers.
          </li>
        </ul>

        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600">Upload Date:</strong> October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Number;
