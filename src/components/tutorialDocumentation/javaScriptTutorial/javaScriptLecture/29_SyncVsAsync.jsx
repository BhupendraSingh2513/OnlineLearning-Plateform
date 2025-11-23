import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const SyncVsAsync = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 ${
          darkMode
            ? "bg-gray-800 border-gray-400"
            : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-8">
          ⚙️ Synchronous vs Asynchronous JavaScript
        </h1>

        {/* Synchronous */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Synchronous JavaScript
          </h2>
          <p className="text-lg mb-4">
            <strong className="text-blue-600">Definition:</strong> Executes{" "}
            <strong className="text-blue-600">line by line</strong> — each operation
            blocks the next one until finished.
          </p>

          <h3 className="text-xl font-semibold text-[#1a5276] mt-4 mb-2">
            🧩 Example:
          </h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-sm overflow-x-auto mb-4">
{`console.log("Task 1");
console.log("Task 2");
console.log("Task 3");`}
          </pre>

          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Normal functions</li>
            <li>Loops</li>
            <li>Conditionals</li>
          </ul>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Asynchronous */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            🔹 Asynchronous JavaScript
          </h2>
          <p className="text-lg mb-4">
            Allows execution without blocking — work happens in the{" "}
            <strong className="text-blue-600">background</strong>.
          </p>

          <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-sm overflow-x-auto mb-4">
{`console.log("Task 1");

setTimeout(() => {
  console.log("Task 2 after delay");
}, 2000);

console.log("Task 3");`}
          </pre>

          <h3 className="text-xl font-semibold text-[#1a5276] mb-2">
            🧠 Types of Asynchronous Code
          </h3>
          <ul className="list-disc list-inside ml-4 mb-6 text-lg">
            <li>Callbacks</li>
            <li>Promises</li>
            <li>Async / Await</li>
          </ul>

          {/* Callback Example */}
          <h3 className="text-xl font-semibold text-[#1a5276] mb-2">
            1️⃣ Callback Example
          </h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-sm overflow-x-auto mb-8">
{`function fetchData(callback) {
  setTimeout(() => callback("Data loaded"), 2000);
}

function display(data) {
  console.log(data);
}

fetchData(display);`}
          </pre>

          {/* Promise Example */}
          <h3 className="text-xl font-semibold text-[#1a5276] mb-2">2️⃣ Promises</h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-sm overflow-x-auto mb-8">
{`const promise = new Promise((resolve) => {
  setTimeout(() => resolve("Promise resolved!"), 2000);
});

promise.then(res => console.log(res));`}
          </pre>

          {/* Async Await Example */}
          <h3 className="text-xl font-semibold text-[#1a5276] mb-2">3️⃣ Async Await</h3>
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-xl text-sm overflow-x-auto mb-8">
{`async function getData() {
  const data = await new Promise((resolve) =>
    setTimeout(() => resolve("Async/Await done!"), 2000)
  );
  console.log(data);
}
getData();`}
          </pre>
        </section>

        <hr className="border-gray-300 my-8" />

        {/* Table */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
            💡 Key Differences
          </h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full border border-gray-400 text-center text-lg">
              <thead className="bg-[#1a5276] text-white">
                <tr>
                  <th className="p-3 border">Aspect</th>
                  <th className="p-3 border">Synchronous</th>
                  <th className="p-3 border">Asynchronous</th>
                </tr>
              </thead>
              <tbody
                className={`${darkMode ? "text-gray-100" : "text-[#222]"}`}
              >
                <tr>
                  <td className="border p-2">Execution</td>
                  <td className="border p-2">Blocking</td>
                  <td className="border p-2">Non-blocking</td>
                </tr>
                <tr>
                  <td className="border p-2">Performance</td>
                  <td className="border p-2">Slow for heavy tasks</td>
                  <td className="border p-2">Efficient for delays</td>
                </tr>
                <tr>
                  <td className="border p-2">Uses</td>
                  <td className="border p-2">Loops & normal code</td>
                  <td className="border p-2">APIs, fetch, timers</td>
                </tr>
                <tr>
                  <td className="border p-2">User Experience</td>
                  <td className="border p-2">May freeze UI</td>
                  <td className="border p-2">Smooth UI</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center opacity-80 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600">Upload Date:</strong> October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default SyncVsAsync;
