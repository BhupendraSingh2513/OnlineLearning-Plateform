import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Object2 = () => {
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
        
        {/* Header */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          🧩 Objects in JavaScript
        </h1>

        <p
          className={`text-lg text-center mb-8 ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          Comprehensive guide with examples, methods, and object operations.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Section 1: What is an Object */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 What is an Object?
        </h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          In JavaScript, an{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>object</strong> is a special data structure
          that allows you to store collections of key-value pairs. It can contain{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>properties</strong> (data) and{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>methods</strong> (functions).
        </p>

        <div
          className={`p-4 rounded-md mb-8 border-l-4 ${
            darkMode ? "bg-gray-700 border-blue-400" : "bg-blue-50 border-blue-700"
          }`}
        >
          <p className={`text-lg ${darkMode ? "text-gray-200" : "text-[#222]"}`}>
            Objects help organize complex data and behaviors in structured form.
          </p>
        </div>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Section 2: Creating Objects */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Creating Objects
        </h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          You can create objects in JavaScript using several methods:
        </p>

        <ul className={`list-disc list-inside ml-4 mb-6 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Object Literal</strong></li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Object Constructor</strong></li>
          <li><strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Constructor Function</strong></li>
        </ul>

        <pre
          className={`p-4 rounded-lg overflow-x-auto text-sm sm:text-base mb-8 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >
{`let person = {
  name: "Alice",
  age: 25,
  greet: function() {
    console.log("Hello, my name is " + this.name);
  }
};`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Section 3: Accessing Properties */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Accessing Object Properties
        </h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          You can access object values using{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>dot notation</strong> or{" "}
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>bracket notation</strong>.
        </p>

        <pre
          className={`p-4 rounded-lg overflow-x-auto text-sm sm:text-base mb-8 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >
{`console.log(person.name);   // Dot notation
console.log(person["age"]); // Bracket notation`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Section 4: Modifying Objects */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Modifying Objects
        </h2>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          You can add, update, or delete properties dynamically.
        </p>

        <pre
          className={`p-4 rounded-lg overflow-x-auto text-sm sm:text-base mb-8 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >
{`person.height = 170;
person.age = 26;
delete person.name;`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Section 5: Object Methods */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Object Methods
        </h2>

        <ul
          className={`list-disc list-inside ml-4 mb-8 text-lg ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          <li><code className={`${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>Object.keys()</code> – Returns property names.</li>
          <li><code className={`${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>Object.values()</code> – Returns property values.</li>
          <li><code className={`${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>Object.entries()</code> – Returns key-value pairs.</li>
          <li><code className={`${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>Object.assign()</code> – Copies properties to another object.</li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Section 6: Example */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Example: Working with Objects
        </h2>

        <pre
          className={`p-4 rounded-lg overflow-x-auto text-sm sm:text-base mb-8 ${
            darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-100 text-red-600"
          }`}
        >
{`let student = {
  name: "Bob",
  age: 22,
  introduce: function() {
    console.log("Hi, I'm " + this.name);
  }
};

student.introduce();
student.age = 23;`}
        </pre>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Section 7: Interview Questions */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Interview Questions
        </h2>

        <ol
          className={`list-decimal list-inside ml-4 mb-8 text-lg space-y-1 ${
            darkMode ? "text-gray-300" : "text-[#222]"
          }`}
        >
          <li>What is an object in JavaScript?</li>
          <li>How do you create an object?</li>
          <li>Explain dot vs bracket notation.</li>
          <li>What does the <code className={`${darkMode ? "bg-gray-700 text-red-400" : "bg-gray-100 text-red-600"} px-1 py-0.5 rounded`}>this</code> keyword do?</li>
          <li>What is Object.freeze() used for?</li>
        </ol>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Footer */}
        <footer
          className={`text-center text-sm mt-10 ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>

      </div>
    </div>
  );
};

export default Object2;
