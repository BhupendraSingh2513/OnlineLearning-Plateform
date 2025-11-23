import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Strings = () => {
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
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          📘 JavaScript Strings
        </h1>
        <p className={`text-lg mb-8 text-center ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          Learn how to manipulate, compare, and format{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Strings</strong> effectively in{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>JavaScript</strong>.
        </p>

        <hr className={`border-gray-300 dark:border-gray-600 my-8`} />

        {/* 🧠 Overview */}
        <h2
          className={`text-2xl font-semibold mb-3 transition-colors duration-300 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🧠 Overview
        </h2>
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          A <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>String</strong> in JavaScript is a
          sequence of characters enclosed within single, double, or backtick
          quotes. Strings are{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>immutable</strong> — once created,
          their contents cannot be changed directly.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* 🧵 Template Literals */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧵 Template Literals (ES6 Feature)</h2>
        <p className="text-lg mb-4">
          Template literals use backticks (<code className="text-red-600">``</code>) and allow
          embedding expressions directly inside strings using{" "}
          <code className="text-red-600">${"{expression}"}</code>.
        </p>

        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg mb-8 text-sm sm:text-base overflow-x-auto">
{`let name = "Bhupendra";
let age = 22;
console.log(\`My name is \${name} and I am \${age} years old.\`);`}
        </pre>

        <p className="text-lg mb-4">
          They also support <strong className="text-blue-600">multiline strings</strong>:
        </p>

        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg mb-8 text-sm sm:text-base overflow-x-auto">
{`let msg = \`This is
a multiline
string.\`;`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* ⚙️ Comparison */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">⚙️ String Comparison</h2>
        <p className="text-lg mb-4">
          Strings are compared{" "}
          <strong className="text-blue-600">lexicographically</strong> — based on Unicode values.
        </p>

        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg mb-8 text-sm sm:text-base overflow-x-auto">
{`console.log("apple" < "banana"); // true
console.log("abc" > "Abc");       // true`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 💡 Conversion */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">💡 String Conversion</h2>
        <p className="text-lg mb-4">Convert other data types to string using:</p>

        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg mb-8 text-sm sm:text-base overflow-x-auto">
{`String(123);      // "123"
(123).toString();  // "123"
true.toString();   // "true"`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 🧩 Example */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧩 Example Code</h2>
        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg mb-8 text-sm sm:text-base overflow-x-auto">
{`let text = " JavaScript ";
console.log(text.length);        // 12
console.log(text.trim());        // "JavaScript"
console.log(text.toUpperCase()); // " JAVASCRIPT "
console.log(text.slice(1, 5));   // "Java"
console.log(text.includes("Script")); // true

let name = "Bhupendra";
let greeting = \`Hello, \${name}!\`;
console.log(greeting); // Hello, Bhupendra!`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 🚀 Key Takeaways */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🚀 Key Takeaways</h2>
        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li>Strings are <strong className="text-blue-600">immutable</strong>.</li>
          <li>
            Use <strong className="text-blue-600">template literals</strong> for dynamic and multiline text.
          </li>
          <li>
            Common methods:{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">trim()</code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">split()</code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">replaceAll()</code>.
          </li>
          <li>Comparison is Unicode-based (lexicographical order).</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* FOOTER */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Strings;
