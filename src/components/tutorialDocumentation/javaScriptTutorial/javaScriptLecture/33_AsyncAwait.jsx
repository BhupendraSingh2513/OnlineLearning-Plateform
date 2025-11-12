import React from "react";

const AsyncAwait = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚡ Async–Await in JavaScript
        </h1>

        {/* Definition */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📘 Definition</h2>
          <p className="text-lg mb-4">
            <strong className="text-blue-600">Async–Await</strong> is a modern way to handle
            asynchronous operations in JavaScript. It’s built on top of{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">Promises</code> and allows asynchronous code to look and behave like
            synchronous code — improving readability and maintainability.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Why Use */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">💡 Why Use Async–Await?</h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Makes asynchronous code look synchronous.</li>
            <li>Reduces callback hell and promise chaining complexity.</li>
            <li>Improves readability and debugging.</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Syntax */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧩 Syntax</h2>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto mb-4">
{`async function functionName() {
  try {
    const result = await someAsyncOperation();
    console.log(result);
  } catch (error) {
    console.error(error);
  }
}`}
          </pre>
          <p className="text-lg mb-4">
            The <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">async</code> keyword
            makes a function return a <strong className="text-blue-600">Promise</strong>. <br />
            The <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">await</code> keyword
            pauses execution until the Promise resolves or rejects.
          </p>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Basic Async */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">1️⃣ Basic Async Function</h3>
          <p className="text-lg mb-4">
            Async functions automatically return a Promise — even if you return a simple value.
          </p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto">
{`async function greet() {
  return "Hello from Async Function!";
}

greet().then((message) => console.log(message));
// Output: Hello from Async Function!`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Await with Promise */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">2️⃣ Using Await with Promise</h3>
          <p className="text-lg mb-4">
            The <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">await</code> keyword
            waits until a Promise resolves.
          </p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto">
{`function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data fetched successfully!");
    }, 2000);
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

        <hr className="border-gray-300 my-8" />

        {/* Error Handling */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">
            3️⃣ Async–Await with Error Handling (try–catch)
          </h3>
          <p className="text-lg mb-4">
            Use <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">try...catch</code> to
            handle rejected promises or runtime errors gracefully.
          </p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto">
{`function fetchUserData() {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject("Failed to fetch user data!");
    }, 2000);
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

        <hr className="border-gray-300 my-8" />

        {/* Multiple Await */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">4️⃣ Multiple Await Statements</h3>
          <p className="text-lg mb-4">
            You can use multiple{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">await</code> statements
            to perform asynchronous operations in sequence.
          </p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto">
{`function taskOne() {
  return new Promise((resolve) => setTimeout(() => resolve("Task 1 Done"), 1000));
}
function taskTwo() {
  return new Promise((resolve) => setTimeout(() => resolve("Task 2 Done"), 1500));
}

async function runTasks() {
  const result1 = await taskOne();
  console.log(result1);

  const result2 = await taskTwo();
  console.log(result2);
}

runTasks();`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Parallel Execution */}
        <section className="mb-10">
          <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">
            5️⃣ Running Async Tasks in Parallel (Promise.all)
          </h3>
          <p className="text-lg mb-4">
            Use{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">Promise.all()</code> to
            execute multiple asynchronous operations simultaneously.
          </p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm overflow-x-auto">
{`function getUser() {
  return new Promise((resolve) => setTimeout(() => resolve("User Loaded"), 1000));
}
function getPosts() {
  return new Promise((resolve) => setTimeout(() => resolve("Posts Loaded"), 1500));
}

async function loadAllData() {
  const [user, posts] = await Promise.all([getUser(), getPosts()]);
  console.log(user);
  console.log(posts);
}

loadAllData();`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Key Points */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">💎 Key Points</h2>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">async</code> makes a
              function return a Promise.
            </li>
            <li>
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">await</code> pauses
              the function until the Promise settles.
            </li>
            <li>
              Use <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">try...catch</code>{" "}
              for proper error handling.
            </li>
            <li>
              Combine{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">await</code> with{" "}
              <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">Promise.all()</code>{" "}
              for efficient parallel execution.
            </li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Footer */}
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

export default AsyncAwait;
