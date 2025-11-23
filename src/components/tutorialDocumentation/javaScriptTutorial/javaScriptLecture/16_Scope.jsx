import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Scope = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      {/* Outer Card */}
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
          📘 JavaScript Scope
        </h1>

        {/* Introduction */}
        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          In JavaScript, <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>scope</strong> defines the current
          execution context that determines where variables and functions are accessible. Simply put, it decides
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}> which variables are visible</strong> at a given point in your code.
        </p>

        <p className={`text-lg mb-4 ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          JavaScript has <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>two main types of scope</strong> — global and local (block/function). Understanding
          them is essential for writing efficient and bug-free programs.
        </p>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Global and Local Scope */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Types of Scope
        </h2>
        <ul className={`list-disc list-inside ml-4 mb-6 text-lg ${darkMode ? "text-gray-300" : "text-[#222]"}`}>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Global Scope:</strong> Variables declared outside any
            block or function can be accessed from anywhere in the code.
          </li>
          <li>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Local (Block) Scope:</strong> Variables declared inside a
            block (<code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">{`{}`}</code>)
            or function are accessible only within that block or function.
          </li>
        </ul>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example 1 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Example 1: Block vs Function Scope
        </h2>
        <pre
          className={`rounded-xl p-4 overflow-x-auto text-sm sm:text-base mb-6 ${
            darkMode ? "bg-gray-900 text-gray-200" : "bg-[#1e1e1e] text-[#f8f8f2]"
          }`}
        >
{`if (true) {
  let blockScoped = "I'm block scoped (let)";
  const alsoBlock = "I'm block scoped (const)";
  var functionScoped = "I'm function scoped (var)";

  console.log(blockScoped);   // ✅ Accessible
  console.log(alsoBlock);     // ✅ Accessible
  console.log(functionScoped); // ✅ Accessible
}

console.log(blockScoped);   // ❌ Not Accessible
console.log(alsoBlock);     // ❌ Not Accessible
console.log(functionScoped); // ✅ Accessible`}
        </pre>

        <div
          className={`border-l-4 rounded-md p-4 italic mb-6 ${
            darkMode ? "bg-gray-700 border-blue-400" : "bg-gray-100 border-[#1a5276]"
          }`}
        >
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Note:</strong> Variables declared with{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">let</code> and{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">const</code> are
          block-scoped, whereas{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">var</code> is
          function-scoped.
        </div>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example 2 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Example 2: Global and Local Scope
        </h2>
        <pre
          className={`rounded-xl p-4 overflow-x-auto text-sm sm:text-base mb-6 ${
            darkMode ? "bg-gray-900 text-gray-200" : "bg-[#1e1e1e] text-[#f8f8f2]"
          }`}
        >
{`var globalVar = "I am a global variable";

function testScope() {
  var localVar = "I am a local variable";
  console.log(globalVar); // ✅ Accessible
  console.log(localVar);  // ✅ Accessible
}

testScope();

console.log(globalVar); // ✅ Accessible
console.log(localVar);  // ❌ Not Accessible`}
        </pre>

        <div
          className={`border-l-4 rounded-md p-4 italic mb-6 ${
            darkMode ? "bg-gray-700 border-blue-400" : "bg-gray-100 border-[#1a5276]"
          }`}
        >
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Tip:</strong> Global variables can be accessed
          anywhere, but local ones are limited to their scope. Keep your global variables minimal to
          avoid conflicts.
        </div>

        <hr className={`${darkMode ? "border-gray-600" : "border-gray-300"} my-8`} />

        {/* Example 3 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Example 3: var, let, and const Behavior
        </h2>
        <pre
          className={`rounded-xl p-4 overflow-x-auto text-sm sm:text-base mb-6 ${
            darkMode ? "bg-gray-900 text-gray-200" : "bg-[#1e1e1e] text-[#f8f8f2]"
          }`}
        >
{`if (true) {
  const a = 10;
  let b = 20;
  var c = 30;

  console.log(a); // 10
  console.log(b); // 20
  console.log(c); // 30
}

console.log(a); // ❌ Not Accessible
console.log(b); // ❌ Not Accessible
console.log(c); // ✅ Accessible`}
        </pre>

        <div
          className={`border-l-4 rounded-md p-4 italic mb-8 ${
            darkMode ? "bg-gray-700 border-blue-400" : "bg-gray-100 border-[#1a5276]"
          }`}
        >
          <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Remember:</strong> Always use{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">let</code> or{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">const</code> instead of{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">var</code> to maintain
          predictable scoping.
        </div>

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

export default Scope;
