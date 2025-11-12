import React from "react";

const Comparison = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        {/* Page Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚖️ JavaScript Comparison Operators
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-8">
          In JavaScript, <strong className="text-blue-600">comparison operators</strong> are used to compare values and determine the relationship
          between them. These operators return a boolean value: <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">true</code> or{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">false</code>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Section 1 - Strict Equality */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Strict Equality (<code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">===</code>)
        </h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">strict equality operator</strong> checks both the <strong>value</strong> and <strong>type</strong> of the operands.
        </p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-[15px] overflow-x-auto mb-8">
{`console.log(5 === 5); // true
console.log(5 === "5"); // false
console.log(true === 1); // false
console.log(null === undefined); // false
console.log(Object.is(NaN, NaN)); // true`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section 2 - Loose Equality */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Loose Equality (<code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">==</code>)
        </h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">loose equality operator</strong> compares values after performing type conversion (coercion). It’s less strict and can
          produce unexpected results.
        </p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-[15px] overflow-x-auto mb-8">
{`console.log(5 == 5); // true
console.log(5 == "5"); // true
console.log(true == 1); // true
console.log(false == 0); // true
console.log(null == undefined); // true
console.log(NaN == NaN); // false`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section 3 - Relational Operators */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Relational Operators</h2>
        <p className="text-lg mb-4">
          These operators are used to compare the <strong className="text-blue-600">relative order</strong> of two values (greater than, less than, etc.).
        </p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-[15px] overflow-x-auto mb-8">
{`console.log(5 > 3); // true
console.log(5 < 3); // false
console.log("abc" > "ab"); // true
console.log("2" > "12"); // true (string comparison)
console.log(null >= 0); // true
console.log(undefined > 0); // false`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section 4 - Comparing Different Types */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Comparing Different Types</h2>
        <p className="text-lg mb-4">
          When comparing values of <strong className="text-blue-600">different types</strong>, JavaScript automatically converts them into compatible types before comparison.
        </p>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg text-[15px] overflow-x-auto mb-8">
{`console.log(5 > "3"); // true
console.log("5" < 3); // false
console.log(true > false); // true
console.log(null > -1); // true
console.log(undefined == null); // true
console.log(undefined === null); // false`}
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

export default Comparison;
