import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Number = () => {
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
        {/* HEADER */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          🔢 JavaScript Numbers
        </h1>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          In JavaScript, there is only{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            one type of number
          </strong>
          . It can represent both{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            integer
          </strong>{" "}
          and{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            floating-point
          </strong>{" "}
          values.
        </p>

        <p className={`text-lg mb-8 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          JavaScript numbers follow the{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
            IEEE-754 double-precision format
          </strong>{" "}
          and can represent special values like{" "}
          <code className={`px-1.5 py-0.5 rounded ${
            darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"
          }`}>Infinity</code>,{" "}
          <code className={`px-1.5 py-0.5 rounded ${
            darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"
          }`}>-Infinity</code>,{" "}
          and{" "}
          <code className={`px-1.5 py-0.5 rounded ${
            darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"
          }`}>NaN</code>.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* EXAMPLE */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🧠 Example
        </h2>

        <pre
          className={`rounded-lg p-4 text-[15px] overflow-x-auto mb-8 shadow ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >{`let a = 42;
let b = 3.14;
let c = 1e6;
let d = -Infinity;
let e = NaN;`}</pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* FACTS */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 JavaScript Number Facts
        </h2>

        <ul className={`list-disc list-inside ml-4 mb-6 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Number.MAX_VALUE</strong> – Largest possible number</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Number.MIN_VALUE</strong> – Smallest positive number</li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Number.POSITIVE_INFINITY</strong></li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Number.NEGATIVE_INFINITY</strong></li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Number.NaN</strong></li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* METHODS */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Number Methods
        </h2>

        <ul className={`list-disc list-inside ml-4 mb-6 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          {[
            "Number.isInteger() → Check integer",
            "Number.parseFloat() → Convert to float",
            "Number.parseInt() → Convert to integer",
            "toFixed() → Round decimals",
            "toPrecision() → Round precision",
            "toString() → Convert to string",
            "valueOf() → Primitive value"
          ].map((item, i) => (
            <li key={i}>
              <code className={`px-1.5 py-0.5 rounded ${
                darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"
              }`}>
                {item.split(" → ")[0]}
              </code>{" "}
              → {item.split(" → ")[1]}
            </li>
          ))}
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* type conversion */}
        <h2 className={`text-2xl font-semibold mb-3 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔹 Type Conversion
        </h2>

        <pre
          className={`rounded-lg p-4 text-[15px] overflow-x-auto mb-8 shadow ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >{`Number("123");
Number("123.45");
Number("abc");
parseInt("100px");
parseFloat("10.5kg");`}</pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* PRIMITIVE vs OBJECT */}
        <h2 className={`text-2xl font-semibold mb-3 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🔹 Number Object vs Primitive
        </h2>

        <pre
          className={`rounded-lg p-4 text-[15px] overflow-x-auto mb-8 shadow ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >{`let x = 10;
let y = new Number(10);

console.log(typeof x); // "number"
console.log(typeof y); // "object"`}</pre>

        <p className={`text-lg mb-8 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          Avoid using{" "}
          <code className={`px-1.5 py-0.5 rounded ${
            darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"
          }`}>new Number()</code>{" "}
          — it creates a wrapper object instead of a primitive number.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* KEY POINTS */}
        <h2 className={`text-2xl font-semibold mb-3 ${
          darkMode ? "text-blue-300" : "text-[#0d47a1]"
        }`}>
          🚀 Key Takeaways
        </h2>

        <ul className={`list-disc list-inside ml-4 mb-6 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>One number type in JavaScript</li>
          <li>IEEE-754 double precision standard</li>
          <li>Supports integer, float, NaN & Infinity</li>
          <li>Provides useful built-in number methods</li>
          <li>No need for <code>new Number()</code></li>
        </ul>

        {/* FOOTER */}
        <footer className={`text-center text-sm mt-10 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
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

export default Number;
