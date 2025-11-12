import React from "react";

const RecursiveFunction = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🔁 Recursive Function in JavaScript
        </h1>

        <p className="text-gray-700 leading-relaxed mb-4 text-lg">
          A <b>recursive function</b> is a function that <b>calls itself</b> 
          until a specific condition (called the <b>base case</b>) is met.  
          It’s commonly used for tasks that can be divided into smaller, similar sub-tasks.
        </p>

        <hr className="border-gray-300 my-6" />

        {/* Syntax */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-2">📘 Syntax</h2>
        <pre className="bg-[#f4f4f4] text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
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

        <p className="text-gray-700 mb-4">
          ✅ The recursion continues until the <b>base condition</b> becomes true.  
          Without it, the function will call itself infinitely (causing a stack overflow error).
        </p>

        <hr className="border-gray-300 my-6" />

        {/* Example 1 - Factorial */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-2">
          1️⃣ Example: Factorial of a Number
        </h2>

        <p className="text-gray-700 mb-3">
          The factorial of a number (<code>n!</code>) is calculated by multiplying all positive integers up to that number.  
          Example: <code>5! = 5 × 4 × 3 × 2 × 1 = 120</code>
        </p>

        <pre className="bg-[#f4f4f4] text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`function factorial(n) {
  if (n === 1) {        // base case
    return 1;
  } else {
    return n * factorial(n - 1);  // recursive call
  }
}

console.log(factorial(5)); // Output: 120`}
        </pre>

        <p className="text-gray-700 mb-4">
          ✅ <b>Real-Time Purpose:</b> Used in mathematical calculations, 
          finding combinations, or solving problems like permutations.
        </p>

        <hr className="border-gray-300 my-6" />

        {/* Example 2 - Countdown */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-2">
          2️⃣ Example: Countdown using Recursion
        </h2>

        <p className="text-gray-700 mb-3">
          A recursive function can be used to print numbers in reverse order.
        </p>

        <pre className="bg-[#f4f4f4] text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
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

        <p className="text-gray-700 mb-4">
          ✅ <b>Real-Time Purpose:</b> Used in creating timers, reverse loops, and animation delays.
        </p>

        <hr className="border-gray-300 my-6" />

        {/* Example 3 - Sum of Array */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-2">
          3️⃣ Example: Sum of Array Elements (Recursively)
        </h2>

        <pre className="bg-[#f4f4f4] text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`function sumArray(arr, index = 0) {
  if (index === arr.length) return 0;   // base case
  return arr[index] + sumArray(arr, index + 1);  // recursive call
}

console.log(sumArray([2, 4, 6, 8]));  // Output: 20`}
        </pre>

        <p className="text-gray-700 mb-4">
          ✅ <b>Real-Time Purpose:</b> Used in data structure operations like tree traversal, array flattening, or summing data recursively.
        </p>

        <hr className="border-gray-300 my-6" />

        {/* Example 4 - Fibonacci */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-2">
          4️⃣ Example: Fibonacci Series
        </h2>

        <p className="text-gray-700 mb-3">
          Each number in the Fibonacci series is the sum of the two preceding ones.
        </p>

        <pre className="bg-[#f4f4f4] text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`function fibonacci(n) {
  if (n <= 1) return n; // base case
  return fibonacci(n - 1) + fibonacci(n - 2); // recursive call
}

console.log(fibonacci(6)); // Output: 8`}
        </pre>

        <p className="text-gray-700 mb-4">
          ✅ <b>Real-Time Purpose:</b> Used in algorithm design, dynamic programming, and prediction models.
        </p>

        <hr className="border-gray-300 my-6" />

        {/* Key Points */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-2">✅ Key Points</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>A recursive function calls itself until a base condition is met.</li>
          <li>Every recursive function must have a <b>base case</b> to stop infinite recursion.</li>
          <li>Recursion is used when problems can be broken into smaller similar subproblems.</li>
          <li>Common uses: factorial, Fibonacci, data traversal, searching, and mathematical computations.</li>
        </ul>

        <p className="text-center text-[#1a5276] font-semibold mt-8">
          ✍️ Created by Bhupendra Singh
        </p>
      </div>
    </div>
  );
};

export default RecursiveFunction;
