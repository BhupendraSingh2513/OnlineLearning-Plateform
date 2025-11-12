import React from "react";

const Strings = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        
        {/* HEADER */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 JavaScript Strings
        </h1>
        <p className="text-lg mb-8 text-center">
          Learn how to manipulate, compare, and format{" "}
          <strong className="text-blue-600">Strings</strong> effectively in{" "}
          <strong className="text-blue-600">JavaScript</strong>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* 🧠 Overview */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧠 Overview</h2>
        <p className="text-lg mb-4">
          A <strong className="text-blue-600">String</strong> in JavaScript is a
          sequence of characters enclosed within single, double, or backtick
          quotes. Strings are{" "}
          <strong className="text-blue-600">immutable</strong> — once created,
          their contents cannot be changed directly.
        </p>

        <pre className="bg-gray-100 text-red-600 p-4 rounded-lg mb-8 text-sm sm:text-base overflow-x-auto">
{`let str1 = "Hello";   // Double quotes
let str2 = 'World';   // Single quotes
let str3 = \`Hi \${str1}\`; // Template literal`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 🧮 Common Methods */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧮 Common String Methods</h2>
        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">length</code> – Returns the number of characters.</li>
          <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">toUpperCase()</code> – Converts text to uppercase.</li>
          <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">toLowerCase()</code> – Converts text to lowercase.</li>
          <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">slice(start, end)</code> – Extracts part of a string.</li>
          <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">trim()</code> – Removes whitespace.</li>
          <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">replaceAll(a, b)</code> – Replaces all matches.</li>
          <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">split(separator)</code> – Splits string into an array.</li>
          <li><code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">repeat(n)</code> – Repeats string n times.</li>
        </ul>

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
