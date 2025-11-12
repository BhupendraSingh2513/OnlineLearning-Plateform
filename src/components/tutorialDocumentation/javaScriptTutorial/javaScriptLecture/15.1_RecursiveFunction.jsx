import React from "react";

const RecursiveFunction = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🔁 Recursive Function in JavaScript
        </h1>

        <p className="text-lg mb-4">
          A <strong className="text-blue-600">recursive function</strong> is a function that{" "}
          <strong className="text-blue-600">calls itself</strong> until a specific condition
          (called the <strong className="text-blue-600">base case</strong>) is met.  
          It’s commonly used for tasks that can be divided into smaller, similar sub-tasks.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📘 Syntax</h2>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`function functionName(parameters) {
  if (baseCondition) {
    // stop recursion
    return result;
  } else {
    // recursive call
    return functionName(modifiedParameter);
  }
}`}
        </pre>

        <p className="text-lg mb-8">
          ✅ The recursion continues until the <strong className="text-blue-600">base condition</strong> becomes true.  
          Without it, the function will call itself infinitely (causing a <strong className="text-blue-600">stack overflow error</strong>).
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Example 1 - Factorial */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">1️⃣ Example: Factorial of a Number</h2>

        <p className="text-lg mb-4">
          The factorial of a number (<code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">n!</code>) 
          is calculated by multiplying all positive integers up to that number.  
          Example: <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">5! = 5 × 4 × 3 × 2 × 1 = 120</code>
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`function factorial(n) {
  if (n === 1) {        // base case
    return 1;
  } else {
    return n * factorial(n - 1);  // recursive call
  }
}

console.log(factorial(5)); // Output: 120`}
        </pre>

        <p className="text-lg mb-8">
          ✅ <strong className="text-blue-600">Real-Time Purpose:</strong> Used in mathematical calculations, 
          finding combinations, or solving problems like permutations.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Example 2 - Countdown */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">2️⃣ Example: Countdown using Recursion</h2>

        <p className="text-lg mb-4">
          A recursive function can be used to print numbers in reverse order.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`function countdown(number) {
  if (number === 0) {
    console.log("Time up!");
  } else {
    console.log(number);
    countdown(number - 1); // recursive call
  }
}

countdown(5);

// Output:
// 5
// 4
// 3
// 2
// 1
// Time up!`}
        </pre>

        <p className="text-lg mb-8">
          ✅ <strong className="text-blue-600">Real-Time Purpose:</strong> Used in creating timers, reverse loops, and animation delays.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Example 3 - Sum of Array */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">3️⃣ Example: Sum of Array Elements (Recursively)</h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`function sumArray(arr, index = 0) {
  if (index === arr.length) return 0;   // base case
  return arr[index] + sumArray(arr, index + 1);  // recursive call
}

console.log(sumArray([2, 4, 6, 8]));  // Output: 20`}
        </pre>

        <p className="text-lg mb-8">
          ✅ <strong className="text-blue-600">Real-Time Purpose:</strong> Used in data structure operations like tree traversal,
          array flattening, or summing data recursively.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Example 4 - Fibonacci */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">4️⃣ Example: Fibonacci Series</h2>

        <p className="text-lg mb-4">
          Each number in the Fibonacci series is the sum of the two preceding ones.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`function fibonacci(n) {
  if (n <= 1) return n; // base case
  return fibonacci(n - 1) + fibonacci(n - 2); // recursive call
}

console.log(fibonacci(6)); // Output: 8`}
        </pre>

        <p className="text-lg mb-8">
          ✅ <strong className="text-blue-600">Real-Time Purpose:</strong> Used in algorithm design, dynamic programming, and prediction models.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Key Points */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">✅ Key Points</h2>
        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li>A recursive function calls itself until a base condition is met.</li>
          <li>Every recursive function must have a <strong className="text-blue-600">base case</strong> to stop infinite recursion.</li>
          <li>Recursion is used when problems can be broken into smaller similar subproblems.</li>
          <li>Common uses: factorial, Fibonacci, data traversal, searching, and mathematical computations.</li>
        </ul>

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

export default RecursiveFunction;
