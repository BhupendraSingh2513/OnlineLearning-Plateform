import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const SetTimeoutAndInterval = () => {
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
        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-[#1a5276] dark:text-[#4db6ac]">
          ⏳ setTimeout(), clearTimeout(), setInterval(), clearInterval()
        </h1>

        {/* 1️⃣ setTimeout() */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] dark:text-[#64b5f6] mb-3">
            1️⃣ setTimeout()
          </h2>
          <p className="text-lg mb-4">
            The <strong className="text-blue-600">setTimeout()</strong> method executes a function{" "}
            <strong className="text-blue-600">after a specified delay</strong>.
          </p>

          <h3 className="text-lg font-semibold mb-2 text-[#154360] dark:text-[#81d4fa]">
            Syntax:
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4">
{`setTimeout(function, delay, param1, param2, ...)`}
          </pre>

          <h3 className="text-lg font-semibold text-[#154360] dark:text-[#81d4fa] mb-2">
            Example 1:
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4">
{`setTimeout(() => {
  console.log("Executed after 3 seconds!");
}, 3000);`}
          </pre>

          <h3 className="text-lg font-semibold text-[#154360] dark:text-[#81d4fa] mb-2">
            Example 2:
          </h3>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm">
{`function greet(name) {
  console.log("Hello, " + name);
}
setTimeout(greet, 2000, "Bhupendra Singh");`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* 2️⃣ clearTimeout() */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] dark:text-[#64b5f6] mb-3">
            2️⃣ clearTimeout()
          </h2>
          <p className="text-lg mb-4">
            Used to <strong className="text-blue-600">cancel</strong> a timeout.
          </p>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-red-600 p-4 rounded-lg text-sm mb-4">
{`clearTimeout(timeoutID)`}
          </pre>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-red-600 p-4 rounded-lg text-sm">
{`let timeoutID = setTimeout(() => {
  console.log("This will not run!");
}, 4000);

clearTimeout(timeoutID);
console.log("Timeout canceled!");`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* 3️⃣ setInterval() */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] dark:text-[#64b5f6] mb-3">
            3️⃣ setInterval()
          </h2>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4">
{`let count = 1;
let intervalID = setInterval(() => {
  console.log("Count:", count);
  count++;
  if (count > 5) clearInterval(intervalID);
}, 1000);`}
          </pre>

          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm">
{`setInterval(() => {
  let time = new Date();
  console.log("Current Time:", time.toLocaleTimeString());
}, 1000);`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* 4️⃣ clearInterval() */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold text-[#0d47a1] dark:text-[#64b5f6] mb-3">
            4️⃣ clearInterval()
          </h2>
          <pre className="bg-gray-100 dark:bg-gray-700 border-l-4 border-red-600 p-4 rounded-lg text-sm">
{`let counter = 0;
let timer = setInterval(() => {
  console.log("Counter:", counter);
  counter++;
  if (counter === 3) {
    clearInterval(timer);
    console.log("Interval stopped!");
  }
}, 1000);`}
          </pre>
        </section>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Summary Table */}
        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-3 text-[#0d47a1] dark:text-[#81d4fa]">
            🧠 Summary Table
          </h2>

          <div className="overflow-x-auto">
            <table
              className={`w-full border text-lg ${
                darkMode ? "border-gray-500" : "border-gray-400"
              }`}
            >
              <thead
                className={`${
                  darkMode ? "bg-[#2e7d32]" : "bg-[#1a5276]"
                } text-white`}
              >
                <tr>
                  <th className="p-3 border">Method</th>
                  <th className="p-3 border">Purpose</th>
                  <th className="p-3 border">Runs</th>
                  <th className="p-3 border">Stopped By</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border p-2">setTimeout()</td>
                  <td className="border p-2">Run once after delay</td>
                  <td className="border p-2">Once</td>
                  <td className="border p-2">clearTimeout()</td>
                </tr>
                <tr>
                  <td className="border p-2">setInterval()</td>
                  <td className="border p-2">Run repeatedly</td>
                  <td className="border p-2">Multiple</td>
                  <td className="border p-2">clearInterval()</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-sm mt-10 text-gray-600 dark:text-gray-400">
          <p>
            <strong className="text-blue-600 dark:text-[#4db6ac]">Author:</strong>{" "}
            Bhupendra Singh <br />
            <strong className="text-blue-600 dark:text-[#4db6ac]">Upload Date:</strong>{" "}
            October 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default SetTimeoutAndInterval;
