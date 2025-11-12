import React from "react";

const SetTimeoutAndInterval = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        
        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⏳ setTimeout(), clearTimeout(), setInterval(), clearInterval()
        </h1>
        <p className="text-center text-gray-700 mb-6 text-lg font-medium">
          <strong className="text-blue-600">Author:</strong> Bhupendra Singh
        </p>

        {/* 1️⃣ setTimeout() Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">1️⃣ setTimeout()</h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">setTimeout()</strong> method executes a function{" "}
          <strong className="text-blue-600">after a specified delay</strong> (in milliseconds). It runs the function only once after that delay.
        </p>

        <h3 className="text-lg font-semibold text-[#154360] mb-2">Syntax:</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4">
{`setTimeout(function, delay, param1, param2, ...)`}
        </pre>

        <h3 className="text-lg font-semibold text-[#154360] mb-2">Example 1: Basic Example</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4">
{`setTimeout(() => {
  console.log("Executed after 3 seconds!");
}, 3000);`}
        </pre>

        <h3 className="text-lg font-semibold text-[#154360] mb-2">Example 2: With Function Reference</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-8">
{`function greet(name) {
  console.log("Hello, " + name);
}
setTimeout(greet, 2000, "Bhupendra Singh");
// Output after 2 seconds: Hello, Bhupendra Singh`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 2️⃣ clearTimeout() Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">2️⃣ clearTimeout()</h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">clearTimeout()</strong> method is used to{" "}
          <strong className="text-blue-600">cancel</strong> a timeout created using{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">setTimeout()</code>.
        </p>

        <h3 className="text-lg font-semibold text-[#154360] mb-2">Syntax:</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4">
{`clearTimeout(timeoutID)`}
        </pre>

        <h3 className="text-lg font-semibold text-[#154360] mb-2">Example:</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-8">
{`let timeoutID = setTimeout(() => {
  console.log("This will not run!");
}, 4000);

clearTimeout(timeoutID);
console.log("Timeout canceled!");
// Output: Timeout canceled!`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 3️⃣ setInterval() Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">3️⃣ setInterval()</h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">setInterval()</strong> method runs a function{" "}
          <strong className="text-blue-600">repeatedly</strong> at specified intervals (milliseconds) until stopped using{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">clearInterval()</code>.
        </p>

        <h3 className="text-lg font-semibold text-[#154360] mb-2">Syntax:</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4">
{`setInterval(function, interval, param1, param2, ...)`}
        </pre>

        <h3 className="text-lg font-semibold text-[#154360] mb-2">Example 1: Printing Numbers Every 1 Second</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4">
{`let count = 1;
let intervalID = setInterval(() => {
  console.log("Count:", count);
  count++;
  if (count > 5) clearInterval(intervalID);
}, 1000);`}
        </pre>

        <h3 className="text-lg font-semibold text-[#154360] mb-2">Example 2: Displaying Time Every Second</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-8">
{`setInterval(() => {
  let time = new Date();
  console.log("Current Time:", time.toLocaleTimeString());
}, 1000);`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* 4️⃣ clearInterval() Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">4️⃣ clearInterval()</h2>
        <p className="text-lg mb-4">
          The <strong className="text-blue-600">clearInterval()</strong> method stops the repeated execution set by{" "}
          <strong className="text-blue-600">setInterval()</strong>.
        </p>

        <h3 className="text-lg font-semibold text-[#154360] mb-2">Syntax:</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-4">
{`clearInterval(intervalID)`}
        </pre>

        <h3 className="text-lg font-semibold text-[#154360] mb-2">Example:</h3>
        <pre className="bg-gray-100 border-l-4 border-[#1a5276] p-4 rounded-lg text-sm mb-8">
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

        <hr className="border-gray-300 my-8" />

        {/* 🧠 Summary Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🧠 Summary Table</h2>
        <div className="overflow-x-auto mb-8">
          <table className="w-full border border-gray-400 text-center">
            <thead className="bg-[#1a5276] text-white">
              <tr>
                <th className="p-3 border">Method</th>
                <th className="p-3 border">Purpose</th>
                <th className="p-3 border">Runs</th>
                <th className="p-3 border">Stopped By</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2"><code>setTimeout()</code></td>
                <td className="border p-2">Run a function once after delay</td>
                <td className="border p-2">Once</td>
                <td className="border p-2"><code>clearTimeout()</code></td>
              </tr>
              <tr>
                <td className="border p-2"><code>setInterval()</code></td>
                <td className="border p-2">Run a function repeatedly</td>
                <td className="border p-2">Multiple</td>
                <td className="border p-2"><code>clearInterval()</code></td>
              </tr>
            </tbody>
          </table>
        </div>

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

export default SetTimeoutAndInterval;
