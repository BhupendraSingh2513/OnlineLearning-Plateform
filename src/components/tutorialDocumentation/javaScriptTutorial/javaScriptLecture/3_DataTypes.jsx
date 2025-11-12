import React from "react";

const DataTypes = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        {/* Header */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 Data Types in JavaScript
        </h1>

        <p className="text-lg mb-4">
          JavaScript provides different{" "}
          <strong className="text-blue-600">data types</strong> to hold
          different kinds of values. There are two main categories:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">
              Primitive Data Types (7)
            </strong>
          </li>
          <li>
            <strong className="text-blue-600">
              Non-Primitive Data Types (Objects)
            </strong>
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Primitive Data Types */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🟢 Primitive Data Types
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">String:</strong> Textual data →{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              "Hello, World!"
            </code>
          </li>
          <li>
            <strong className="text-blue-600">Number:</strong> Integers or
            floating points →{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              42
            </code>
            ,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              3.14
            </code>
          </li>
          <li>
            <strong className="text-blue-600">Boolean:</strong> Logical values →
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              true
            </code>
            ,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              false
            </code>
          </li>
          <li>
            <strong className="text-blue-600">Null:</strong> Represents no value
            →{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              null
            </code>
          </li>
          <li>
            <strong className="text-blue-600">Undefined:</strong> Declared but
            not assigned →{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              undefined
            </code>
          </li>
          <li>
            <strong className="text-blue-600">Symbol:</strong> Unique identifier
            →{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              Symbol('id')
            </code>
          </li>
          <li>
            <strong className="text-blue-600">BigInt:</strong> Large integers →
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              9007199254740991n
            </code>
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Non-Primitive Data Types */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🟣 Non-Primitive Data Types (Reference Types)
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">Object:</strong> Key-value pairs →
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              {"{name: 'John', age: 30}"}
            </code>
          </li>
          <li>
            <strong className="text-blue-600">Array:</strong> Ordered collection
            →
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              [1, 2, 3, 4, 5]
            </code>
          </li>
          <li>
            <strong className="text-blue-600">Function:</strong> Block of
            reusable code →
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              function greet() {"{ console.log('Hello!'); }"}
            </code>
          </li>
          <li>
            <strong className="text-blue-600">Date:</strong> Represents date/time
            →
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              new Date()
            </code>
          </li>
          <li>
            <strong className="text-blue-600">RegExp:</strong> Pattern matching →
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              /ab+c/
            </code>
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Notes Section */}
        <h3 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📝 Important Notes
        </h3>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            Primitive data types are{" "}
            <strong className="text-blue-600">immutable</strong>.
          </li>
          <li>
            Non-primitive types (objects) are{" "}
            <strong className="text-blue-600">mutable</strong>.
          </li>
          <li>
            JavaScript is{" "}
            <strong className="text-blue-600">dynamically typed</strong> — type
            is determined at runtime.
          </li>
        </ul>

        <p className="font-semibold text-lg mb-2">Example:</p>
        <pre className="bg-gray-100 p-4 rounded-lg mb-8 text-[15px] overflow-x-auto">
          <code>
{`let name = "Alice";
let age = 30;
let isStudent = false;
let address = null;
let phoneNumber;
let uniqueId = Symbol('id');
let bigNumber = 9007199254740991n;
let person = { name: "Bob", age: 25 };
let numbers = [1, 2, 3, 4, 5];
function greet() { console.log("Hello!"); }
let currentDate = new Date();
let pattern = /ab+c/;`}
          </code>
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Interview Question */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          💬 Interview Question
        </h2>
        <p className="text-lg mb-4">
          <strong className="text-blue-600">
            What are the different data types in JavaScript?
          </strong>
        </p>
        <pre className="bg-gray-100 p-4 rounded-lg mb-8 text-[15px] overflow-x-auto">
          <code>
{`console.log(typeof "Hello"); // "string"
console.log(typeof 42); // "number"
console.log(typeof true); // "boolean"
console.log(typeof null); // "object"
console.log(typeof undefined); // "undefined"
console.log(typeof Symbol('id')); // "symbol"
console.log(typeof 9007199254740991n); // "bigint"
console.log(typeof {name: "John"}); // "object"
console.log(typeof [1, 2, 3]); // "object"
console.log(typeof function() {}); // "function"`}
          </code>
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* String Representation */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          💡 Notes on String Representation and Template Literals
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            Strings can be defined using{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              ""
            </code>
            ,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              ''
            </code>{" "}
            or{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              ``
            </code>
            .
          </li>
          <li>
            <strong className="text-blue-600">Backticks</strong> are used for{" "}
            <strong className="text-blue-600">template literals</strong> to
            embed variables.
          </li>
        </ul>

        <p className="font-semibold text-lg mb-2">Examples:</p>
        <pre className="bg-gray-100 p-4 rounded-lg mb-8 text-[15px] overflow-x-auto">
          <code>
{`let nameUser = "Aadi";
let greeting = \`Hello, \${nameUser}!\`;
let result = \`Sum: \${5 + 10}\`;`}
          </code>
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh{" "}
            <br />
            <strong className="text-blue-600">Upload Date:</strong> October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default DataTypes;
