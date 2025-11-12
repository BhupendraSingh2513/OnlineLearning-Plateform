import React from "react";

const SyncVsAsync = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-8">
          ⚙️ Synchronous vs Asynchronous JavaScript
        </h1>

        {/* Synchronous Section */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Synchronous JavaScript
          </h2>
          <p className="text-lg mb-4">
            <strong className="text-blue-600">Definition:</strong> Synchronous JavaScript executes{" "}
            <strong className="text-blue-600">line by line</strong> — each statement waits for the
            previous one to finish before running the next. This is called{" "}
            <strong className="text-blue-600">blocking execution</strong>.
          </p>

          <h3 className="text-xl font-semibold text-[#1a5276] mt-5 mb-2">🧩 Example:</h3>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4 overflow-x-auto">
{`console.log("Task 1");
console.log("Task 2");
console.log("Task 3");`}
          </pre>

          <p className="text-lg mb-4">
            Each line waits for the previous one to complete before executing.
          </p>

          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Normal function execution</li>
            <li>Loops (for, while, do-while)</li>
            <li>Conditionals (if-else)</li>
          </ul>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4 overflow-x-auto">
{`function greet() {
  console.log("Hello Bhupendra!");
}
greet();

for(let i = 1; i <= 3; i++) {
  console.log("Count:", i);
}`}
          </pre>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-8">
{`Hello Bhupendra!
Count: 1
Count: 2
Count: 3`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Asynchronous Section */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Asynchronous JavaScript
          </h2>
          <p className="text-lg mb-4">
            <strong className="text-blue-600">Definition:</strong> Asynchronous JavaScript allows code
            to run <strong className="text-blue-600">without waiting</strong> for previous operations to
            complete — enabling <strong className="text-blue-600">non-blocking execution</strong>.
          </p>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4 overflow-x-auto">
{`console.log("Task 1");

setTimeout(() => {
  console.log("Task 2 (after delay)");
}, 2000);

console.log("Task 3");`}
          </pre>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-6">
{`Task 1
Task 3
Task 2 (after delay)`}
          </pre>

          <p className="text-lg mb-6">
            The <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">setTimeout()</code>{" "}
            function runs asynchronously — it doesn't block the rest of the code.
          </p>

          <h3 className="text-xl font-semibold text-[#1a5276] mb-2">
            🧠 Types of Asynchronous JavaScript:
          </h3>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Callbacks</li>
            <li>Promises</li>
            <li>Async / Await</li>
          </ul>

          {/* Callbacks */}
          <h3 className="text-xl font-semibold text-[#1a5276] mb-2">1️⃣ Callbacks</h3>
          <p className="text-lg mb-4">
            A callback is a function passed as an argument to another function, executed later.
          </p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4 overflow-x-auto">
{`function fetchData(callback) {
  console.log("Fetching data...");
  setTimeout(() => {
    callback("Data received!");
  }, 2000);
}

function displayData(data) {
  console.log(data);
}

fetchData(displayData);`}
          </pre>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-8">
{`Fetching data...
Data received!`}
          </pre>

          {/* Promises */}
          <h3 className="text-xl font-semibold text-[#1a5276] mb-2">2️⃣ Promises</h3>
          <p className="text-lg mb-4">
            A <strong className="text-blue-600">Promise</strong> represents the result of an async operation,
            which can be <strong>Pending</strong>, <strong>Fulfilled</strong>, or <strong>Rejected</strong>.
          </p>
          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4 overflow-x-auto">
{`const promise = new Promise((resolve, reject) => {
  let success = true;
  setTimeout(() => {
    if (success) resolve("Promise resolved successfully!");
    else reject("Promise rejected!");
  }, 2000);
});

promise
  .then((message) => console.log(message))
  .catch((error) => console.log(error));`}
          </pre>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-8">
{`Promise resolved successfully!`}
          </pre>

          {/* Async/Await */}
          <h3 className="text-xl font-semibold text-[#1a5276] mb-2">3️⃣ Async / Await</h3>
          <p className="text-lg mb-4">
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">async</code> and{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">await</code> simplify
            asynchronous code, making it look synchronous but still non-blocking.
          </p>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4 overflow-x-auto">
{`async function fetchUser() {
  console.log("Fetching user...");
  let user = await new Promise((resolve) =>
    setTimeout(() => resolve("User data loaded!"), 2000)
  );
  console.log(user);
}

fetchUser();`}
          </pre>

          <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-8">
{`Fetching user...
User data loaded!`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Differences Table */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">💡 Key Differences</h2>
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-400 text-center text-lg">
              <thead className="bg-[#1a5276] text-white">
                <tr>
                  <th className="p-3 border">Aspect</th>
                  <th className="p-3 border">Synchronous</th>
                  <th className="p-3 border">Asynchronous</th>
                </tr>
              </thead>
              <tbody className="text-[#222]">
                <tr>
                  <td className="border p-2">Execution</td>
                  <td className="border p-2">Line-by-line, blocking</td>
                  <td className="border p-2">Non-blocking, parallel</td>
                </tr>
                <tr>
                  <td className="border p-2">Performance</td>
                  <td className="border p-2">Slower for heavy tasks</td>
                  <td className="border p-2">Faster (background tasks)</td>
                </tr>
                <tr>
                  <td className="border p-2">Example Functions</td>
                  <td className="border p-2">Normal functions, loops</td>
                  <td className="border p-2">setTimeout, fetch, promises</td>
                </tr>
                <tr>
                  <td className="border p-2">Use Case</td>
                  <td className="border p-2">Simple sequential logic</td>
                  <td className="border p-2">APIs, delays, data fetching</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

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

export default SyncVsAsync;
