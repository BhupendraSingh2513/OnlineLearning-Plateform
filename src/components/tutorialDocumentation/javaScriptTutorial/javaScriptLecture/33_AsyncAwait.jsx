import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const AsyncAwait = () => {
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
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-[#1a5276] dark:text-[#4db6ac]">
          ⚡ Async–Await in JavaScript
        </h1>

        {/* Definition */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            📘 Definition
          </h2>
          <p className="text-lg mb-4">
            <strong className="text-blue-600 dark:text-blue-300">Async–Await</strong> is a modern way
            to handle asynchronous operations using{" "}
            <code className="bg-gray-100 dark:bg-gray-700 text-red-600 dark:text-red-300 px-1.5 py-0.5 rounded">
              Promises
            </code>{" "}
            making async code easier to read and maintain.
          </p>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Why Use */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            💡 Why Use Async–Await?
          </h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg space-y-2">
            <li>Looks like synchronous code</li>
            <li>Reduces callback hell</li>
            <li>Improved readability and debugging</li>
          </ul>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Syntax */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">🧩 Syntax</h2>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 rounded-lg p-4 text-sm overflow-x-auto mb-4">
{`async function functionName() {
  try {
    const result = await someAsyncOperation();
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Basic Async */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            1️⃣ Basic Async Function
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 rounded-lg p-4 text-sm overflow-x-auto">
{`async function greet() {
  return "Hello from Async Function!";
}

greet().then((message) => console.log(message));`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Await Example */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            2️⃣ Using Await with Promise
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 rounded-lg p-4 text-sm overflow-x-auto">
{`function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Data fetched successfully!"), 2000);
  });
}

async function getData() {
  console.log("Fetching data...");
  const data = await fetchData();
  console.log(data);
}

getData();`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Error Handling */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            3️⃣ Async–Await with Error Handling
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 rounded-lg p-4 text-sm overflow-x-auto">
{`function fetchUserData() {
  return new Promise((_, reject) => {
    setTimeout(() => reject("Failed to fetch user data!"), 2000);
  });
}

async function getUserData() {
  try {
    const user = await fetchUserData();
    console.log(user);
  } catch (error) {
    console.error("Error:", error);
  }
}

getUserData();`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Multiple Await */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            4️⃣ Multiple Await Statements
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 rounded-lg p-4 text-sm overflow-x-auto">
{`async function runTasks() {
  const result1 = await taskOne();
  const result2 = await taskTwo();
  console.log(result1, result2);
}

runTasks();`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Parallel Execution */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            5️⃣ Running Async Tasks in Parallel (Promise.all)
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] dark:border-blue-400 rounded-lg p-4 text-sm overflow-x-auto">
{`async function loadAllData() {
  const [user, posts] = await Promise.all([getUser(), getPosts()]);
  console.log(user, posts);
}

loadAllData();`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-700 my-8" />

        {/* Key Points */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#64b5f6]">
            💎 Key Points
          </h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg space-y-2">
            <li><code className="bg-gray-100 dark:bg-gray-600 px-1.5 rounded">async</code> → returns a Promise</li>
            <li><code className="bg-gray-100 dark:bg-gray-600 px-1.5 rounded">await</code> → pauses execution</li>
            <li>Use <code className="bg-gray-100 dark:bg-gray-600 px-1.5 rounded">try...catch</code> for safety</li>
            <li><code className="bg-gray-100 dark:bg-gray-600 px-1.5 rounded">Promise.all()</code> → parallel operations</li>
          </ul>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm mt-10 text-gray-600 dark:text-gray-300">
          <p>
            <strong className="text-blue-600 dark:text-[#4db6ac]">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600 dark:text-[#4db6ac]">Upload Date:</strong> October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default AsyncAwait;
