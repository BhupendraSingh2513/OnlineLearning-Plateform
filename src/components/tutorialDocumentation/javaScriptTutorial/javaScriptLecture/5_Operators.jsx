import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Operators = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      {/* Content Card */}
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-8 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          ⚙️ Operators in JavaScript
        </h1>

        {/* Section Template */}
        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 1. Arithmetic Operators
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            Arithmetic operators are used to perform mathematical operations on
            numbers or variables.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`console.log(5 + 3); // 8
console.log(5 - 3); // 2
console.log(5 * 3); // 15
console.log(5 / 2); // 2.5
console.log(5 % 2); // 1
console.log(5 ** 2); // 25
console.log(5 + "3"); // "53"
console.log("5" - 3); // 2`}
          </code>
        </section>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 2. Assignment Operators
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            Assignment operators assign values to JavaScript variables.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`let a = 5;
a += 3; // 8
a -= 2; // 6
a *= 2; // 12
a /= 3; // 4
a %= 3; // 1
a **= 3; // 1`}
          </code>
        </section>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 3. Increment & Decrement
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            These operators are used to increase or decrease a variable’s value by 1.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`let b = 5;
console.log(b++); // 5
console.log(++b); // 7
console.log(b--); // 7
console.log(--b); // 5`}
          </code>
        </section>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 4. Logical Operators
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            Logical operators are used to combine conditional statements.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`console.log(true && false); // false
console.log(true || false); // true
console.log(!true); // false`}
          </code>
        </section>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 5. Ternary Operator
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            The ternary operator provides a shorthand way of writing an if-else statement.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`let age = 20;
let canVote = (age >= 18) ? "Yes" : "No";
console.log(canVote); // "Yes"`}
          </code>
        </section>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 6. typeof Operator
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            The <code className="bg-gray-100 dark:bg-gray-600 text-red-600 px-1 py-0.5 rounded">typeof</code> operator returns the data type of a variable.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`console.log(typeof 5); // number
console.log(typeof "hello"); // string
console.log(typeof null); // object`}
          </code>
        </section>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 7. Bitwise Operators
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            Bitwise operators work on the binary representations of numbers.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`console.log(5 & 3); // 1
console.log(5 | 3); // 7
console.log(5 ^ 3); // 6
console.log(~5);    // -6`}
          </code>
        </section>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 8. Equality & Relational Operators
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            These operators compare values and return boolean results.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`console.log(5 == "5");  // true
console.log(5 === "5"); // false
console.log(5 > 3); // true`}
          </code>
        </section>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 9. Nullish Coalescing Operator (??)
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            Returns the right-hand operand when the left-hand operand is null or undefined.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`let foo = null;
let bar = foo ?? "default";
console.log(bar); // "default"`}
          </code>
        </section>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        <section className="mb-10">
          <h2
            className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
              darkMode ? "text-blue-300" : "text-[#0d47a1]"
            }`}
          >
            🔹 10. Optional Chaining Operator (?.)
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            Helps safely access deeply nested properties without causing errors.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`let obj = { a: { b: { c: 42 } } };
console.log(obj?.a?.b?.c); // 42
console.log(obj?.x?.y?.z); // undefined`}
          </code>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        <section className="mb-10">
          <h2
            className="text-2xl font-semibold mb-3 transition-colors duration-300"
          >
            🔹 11. Spread Operator (...)
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            Used to expand arrays or objects into individual elements.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`let arr1 = [1, 2, 3];
let arr2 = [...arr1, 4, 5];
console.log(arr2); // [1, 2, 3, 4, 5]`}
          </code>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        <section>
          <h2
            className="text-2xl font-semibold mb-3 transition-colors duration-300"
          >
            🔹 12. Destructuring Assignment
          </h2>
          <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
            Allows unpacking values from arrays or properties from objects.
          </p>
          <code className="block bg-gray-100 dark:bg-gray-600 text-red-600 px-4 py-3 rounded-lg overflow-x-auto text-[15px]">
{`let [x, y] = [1, 2];
let { a, b } = { a: 3, b: 4 };
console.log(x, y, a, b);`}
          </code>
        </section>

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

export default Operators;
