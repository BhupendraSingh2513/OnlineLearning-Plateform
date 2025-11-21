import React, { useState, useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const DataAttributes = () => {
  const { darkMode } = useContext(ThemeContext);
  const [info, setInfo] = useState("Hover over the buttons below!");

  const handleShowData = (event) => {
    const fruit = event.target.getAttribute("data-fruit");
    setInfo(`🍎 You clicked on: ${fruit}`);
  };

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300 
      ${darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300 
        ${darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"}`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 transition-all 
        ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}
        >
          🏷️ HTML — Data Attributes
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          <strong className="text-blue-600">Data attributes</strong> allow you
          to store extra information directly inside an HTML element.
        </p>

        <p className="text-lg mb-6">
          These attributes start with <strong>data-</strong> followed by your
          custom name.
        </p>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Syntax Section */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Syntax of Data Attributes
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<div data-key="value">Content</div>`}
        </pre>

        <p className="text-lg mb-6">
          Access using <strong>dataset</strong> or <strong>getAttribute()</strong>.
        </p>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Example 1 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Example 1: Basic Use of Data Attributes
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
        ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<button data-fruit="Apple">Apple</button>
<button data-fruit="Banana">Banana</button>

<script>
  const buttons = document.querySelectorAll("button");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      alert(btn.dataset.fruit);
    });
  });
</script>`}
        </pre>

        {/* Live Demo */}
        <div
          className={`p-6 rounded-lg mb-8 text-center transition-all 
        ${darkMode ? "bg-gray-800 border border-gray-600" : "bg-[#eef5ff] border-[#1a5276]"}`}
        >
          <h3 className={`text-xl font-semibold mb-4 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
            🍇 Live Example — Click a Button
          </h3>

          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <button
              data-fruit="Apple"
              onClick={handleShowData}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition-colors"
            >
              Apple
            </button>
            <button
              data-fruit="Banana"
              onClick={handleShowData}
              className="bg-yellow-400 text-white px-4 py-2 rounded-md hover:bg-yellow-500 transition-colors"
            >
              Banana
            </button>
            <button
              data-fruit="Mango"
              onClick={handleShowData}
              className="bg-orange-400 text-white px-4 py-2 rounded-md hover:bg-orange-500 transition-colors"
            >
              Mango
            </button>
          </div>

          <p className={`text-lg font-medium ${darkMode ? "text-blue-300" : "text-[#1a5276]"}`}>
            {info}
          </p>
        </div>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Example 2 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Example 2: Accessing Data Attributes in JavaScript
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
        ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`// HTML
<div id="user" data-name="Bhupendra" data-role="Student"></div>

// JavaScript
const user = document.getElementById("user");
console.log(user.dataset.name); // "Bhupendra"
console.log(user.dataset.role); // "Student"

// OR using getAttribute()
console.log(user.getAttribute("data-role"));
`}
        </pre>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Example 3 */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 Example 3: Dynamic UI with Data Attributes
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
        ${darkMode ? "bg-gray-800 text-pink-300 border border-gray-700" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<li data-price="29.99" data-name="Headphones">Buy Now</li>

<script>
  const item = document.querySelector("li");
  console.log(item.dataset.price); // 29.99
  console.log(item.dataset.name);  // Headphones
</script>`}
        </pre>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Comparison Table */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          📊 Comparison Table
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8 
        ${darkMode ? "border border-gray-700" : "border border-gray-300"}`}
        >
          <thead className={`${darkMode ? "bg-blue-600 text-white" : "bg-[#1a5276] text-white"}`}>
            <tr>
              <th className="border p-2">Feature</th>
              <th className="border p-2">Description</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2">data-*</td>
              <td className="border p-2">Stores custom data</td>
              <td className="border p-2">&lt;div data-user="123"&gt;</td>
            </tr>

            <tr>
              <td className="border p-2">dataset</td>
              <td className="border p-2">JS object for data-* attributes</td>
              <td className="border p-2">element.dataset.user</td>
            </tr>

            <tr>
              <td className="border p-2">getAttribute()</td>
              <td className="border p-2">Reads specific data attribute</td>
              <td className="border p-2">element.getAttribute("data-user")</td>
            </tr>
          </tbody>
        </table>

        <hr className={`${darkMode ? "border-gray-700" : "border-gray-300"} my-8`} />

        {/* Best Practices */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          💡 Best Practices
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Use data-* for small metadata.</li>
          <li>Use lowercase + hyphens.</li>
          <li>Don’t use for styling.</li>
          <li>Great for dynamic JS UIs.</li>
        </ul>

        {/* Summary */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          📋 Summary
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Store custom data with data-* attributes.</li>
          <li>Access them using dataset or getAttribute().</li>
          <li>Useful for dynamic UI interactions.</li>
        </ul>

        {/* Footer */}
        <footer className={`text-center text-sm mt-10 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default DataAttributes;
