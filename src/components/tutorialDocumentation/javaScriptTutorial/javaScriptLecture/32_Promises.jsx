import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const Promises = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 ${
          darkMode ? "bg-gray-800 border-[#4db6ac]" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-[#1a5276] dark:text-[#4db6ac]">
          📘 Promises in JavaScript
        </h1>

        {/* Definition */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🔹 Definition
          </h2>
          <p className="text-lg mb-4">
            A <strong className="text-blue-600 dark:text-blue-300">Promise</strong> in JavaScript represents the eventual{" "}
            <strong className="text-blue-600 dark:text-blue-300">completion</strong> or{" "}
            <strong className="text-blue-600 dark:text-blue-300">failure</strong> of an asynchronous operation.
          </p>

          <p className="text-lg mb-3">A promise has three possible states:</p>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li><strong className="text-blue-600 dark:text-blue-300">Pending:</strong> Operation in progress.</li>
            <li><strong className="text-blue-600 dark:text-blue-300">Fulfilled:</strong> Operation successful.</li>
            <li><strong className="text-blue-600 dark:text-blue-300">Rejected:</strong> Operation failed.</li>
          </ul>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Syntax */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🔹 Syntax
          </h2>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 p-4 rounded-lg text-sm overflow-x-auto">
{`let promise = new Promise(function(resolve, reject) {
  if (/* success */) {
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

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Promise Resolved */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🔹 Promise Resolved
          </h2>
          <p className="text-lg mb-4">
            A <strong className="text-blue-600 dark:text-blue-300">resolve()</strong> indicates a successful async operation.
          </p>

          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 p-4 rounded-lg text-sm overflow-x-auto">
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
    console.log("Promise Completed!");
  })
  .catch(function(error) {
    console.log("Promise Failed!");
  });`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Promise Rejected */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🔹 Promise Rejected
          </h2>

          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 p-4 rounded-lg text-sm overflow-x-auto">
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
    console.log("Promise Completed!");
  })
  .catch(function(error) {
    console.log("Promise Failed!");
  });`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Promise Chaining */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🔹 Promise Chaining
          </h2>

          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 p-4 rounded-lg text-sm overflow-x-auto">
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
  });`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Key Points */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            🔹 Key Points
          </h2>

          <ul className="list-disc list-inside ml-4 mb-6 text-lg space-y-2">
            <li>Promises simplify async code management.</li>
            <li>They prevent callback hell.</li>
            <li><code className="bg-gray-100 dark:bg-gray-600 px-1.5 rounded">then()</code> for success handling.</li>
            <li><code className="bg-gray-100 dark:bg-gray-600 px-1.5 rounded">catch()</code> for errors.</li>
            <li><code className="bg-gray-100 dark:bg-gray-600 px-1.5 rounded">finally()</code> always executes.</li>
          </ul>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm mt-10 text-gray-600 dark:text-gray-400">
          <p>
            <strong className="text-blue-600 dark:text-[#4db6ac]">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600 dark:text-[#4db6ac]">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Promises;
