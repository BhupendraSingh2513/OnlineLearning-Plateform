import React from "react";

const Functions = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚙️ JavaScript Functions - Complete Notes
        </h1>

        {/* --- What is a Function --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What is a Function?
        </h2>
        <p className="text-lg mb-4">
          A <strong className="text-blue-600">function</strong> is a block of code designed to perform a specific task. 
          It runs when it is <strong className="text-blue-600">called</strong> or{" "}
          <strong className="text-blue-600">invoked</strong>.
        </p>

        {/* --- Defining a Function --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mt-10 mb-3">
          🔹 Defining a Function
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6">
          <code>{`function greet() {
  console.log("Hello, World!");
}`}</code>
        </pre>

        {/* --- Calling a Function --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mt-10 mb-3">
          🔹 Calling a Function
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6">
          <code>{`greet(); // Output: Hello, World!`}</code>
        </pre>

        {/* --- Function with Parameters --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mt-10 mb-3">
          🔹 Function with Parameters
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6">
          <code>{`function add(a, b) {
  return a + b;
}

console.log(add(5, 10)); // 15`}</code>
        </pre>

        {/* --- Arrow Functions --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mt-10 mb-3">
          🔹 Arrow Functions
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6">
          <code>{`const multiply = (x, y) => x * y;
console.log(multiply(4, 5)); // 20`}</code>
        </pre>

        {/* --- Default and Rest Parameters --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mt-10 mb-3">
          🔹 Default & Rest Parameters
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6">
          <code>{`function multiply(a, b = 1) {
  return a * b;
}

function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}`}</code>
        </pre>

        {/* --- this Keyword --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mt-10 mb-3">
          🔹 this Keyword in Functions
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-4">
          <code>{`const obj = {
  value: 42,
  regular: function() {
    console.log(this.value);
  },
  arrow: () => {
    console.log(this.value);
  }
};

obj.regular(); // 42
obj.arrow();   // undefined`}</code>
        </pre>

        <div className="bg-[#e3f2fd] border-l-4 border-[#1a5276] rounded-md p-4 mb-6">
          <strong className="text-blue-600">Note:</strong> Arrow functions do not have their own{" "}
          <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">this</code> — 
          they inherit it from the surrounding scope.
        </div>

        {/* --- Function Hoisting --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mt-10 mb-3">
          🔹 Function Hoisting
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6">
          <code>{`sayHello(); // Works due to hoisting

function sayHello() {
  console.log("Hello!");
}`}</code>
        </pre>

        {/* --- Passing Objects and Arrays --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mt-10 mb-3">
          🔹 Passing Objects and Arrays
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-6">
          <code>{`const person = { name: "Alice", age: 25 };
function greet({ name, age }) {
  console.log(\`Hi, I'm \${name} and I'm \${age}.\`);
}

const numbers = [1, 2, 3];
function sumArray(arr) {
  return arr.reduce((a, b) => a + b, 0);
}`}</code>
        </pre>

        {/* --- Higher Order and Callback --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mt-10 mb-3">
          🔹 Higher-Order & Callback Functions
        </h2>
        <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-sm sm:text-base overflow-x-auto mb-4">
          <code>{`function higherOrder(fn) {
  fn();
}

function callback() {
  console.log("Callback executed");
}

higherOrder(callback);`}</code>
        </pre>

        <div className="bg-[#e3f2fd] border-l-4 border-[#1a5276] rounded-md p-4 mb-6">
          <strong className="text-blue-600">Real-World Use:</strong> Higher-order functions like{" "}
          <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">map()</code>,{" "}
          <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">filter()</code>, and{" "}
          <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">reduce()</code> 
          rely on callbacks to process data efficiently.
        </div>

        {/* --- Key Takeaway --- */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mt-10 mb-3">
          🔹 Key Takeaways
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            Use <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">function</code> for reusable tasks.
          </li>
          <li>
            Use <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">{"=>"}</code> for concise logic or callbacks.
          </li>
          <li>
            Understand how <code className="bg-gray-100 text-red-600 px-1 py-0.5 rounded">this</code> behaves differently.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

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

export default Functions;
