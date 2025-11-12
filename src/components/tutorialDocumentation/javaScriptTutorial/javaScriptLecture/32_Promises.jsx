import React from "react";

const Promises = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📘 Promises in JavaScript
        </h1>

        {/* Definition */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Definition</h2>
          <p className="text-lg mb-4">
            A <strong className="text-blue-600">Promise</strong> in JavaScript represents the eventual{" "}
            <strong className="text-blue-600">completion</strong> or{" "}
            <strong className="text-blue-600">failure</strong> of an asynchronous operation.
            It provides a cleaner and more readable way to handle async code compared to callbacks.
          </p>

          <p className="text-lg mb-3">A promise has three possible states:</p>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li><strong className="text-blue-600">Pending:</strong> The operation is still in progress.</li>
            <li><strong className="text-blue-600">Fulfilled:</strong> The operation completed successfully.</li>
            <li><strong className="text-blue-600">Rejected:</strong> The operation failed with an error.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Syntax</h2>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto">
{`let promise = new Promise(function(resolve, reject) {
  // Asynchronous code
  if (/* success condition */) {
      resolve("Success Message");
  } else {
      reject("Error Message");
  }
});

promise
  .then(function(result) {
      // handle success
  })
  .catch(function(error) {
      // handle error
  })
  .finally(function() {
      // executes always
  });`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Promise Resolved */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Promise Resolved</h2>
          <p className="text-lg mb-4">
            A resolved promise represents a successful asynchronous operation handled using{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">resolve()</code>.
          </p>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto">
{`let promise = new Promise(function(resolve, reject) {
  let success = true; 
  if(success){
    resolve("Task Completed!");
  } else {
    reject("Task Failed!");
  }
});

promise
  .then(function(message) {
    console.log("Promise successfully Completed!");  
  })
  .catch(function(error) {
    console.log("Promise failed!");
  });
// Output: Task Completed!`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Promise Rejected */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Promise Rejected</h2>
          <p className="text-lg mb-4">
            A rejected promise occurs when an operation fails, using{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">reject()</code>.
          </p>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto">
{`let promise = new Promise(function(resolve, reject) {
  let success = false; 
  if(success){
    resolve("Task Completed!");
  } else {
    reject("Error: Unable to load data!");
  }
});

promise
  .then(function(message) {
    console.log("Promise successfully Completed!");
  })
  .catch(function(error) {
    console.log("Promise Failed!");
  });
// Output: Error: Unable to load data!`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Promise Chaining */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Promise Chaining</h2>
          <p className="text-lg mb-4">
            Chaining allows multiple asynchronous operations to run in sequence. Each{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">then()</code> returns a new promise that can chain the next operation.
          </p>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto">
{`let chainPromise = new Promise(function(resolve, reject) {
  resolve(5);
});

chainPromise
  .then(function(num) {
      console.log("First then:", num);
      return num * 2;
  })
  .then(function(num) {
      console.log("Second then:", num);
      return num * 3;
  })
  .then(function(num) {
      console.log("Third then:", num);
  });
// Output:
// First then: 5
// Second then: 10
// Third then: 30`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Key Points */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Key Points</h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Promises simplify handling of asynchronous code.</li>
            <li>They prevent <strong className="text-blue-600">callback hell</strong> and make async code easier to manage.</li>
            <li>
              Use <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">then()</code> for success and{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">catch()</code> for errors.
            </li>
            <li>
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">finally()</code> runs after completion,
              regardless of success or failure.
            </li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Footer */}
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

export default Promises;
