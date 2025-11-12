import React, { useState } from "react";

const DataAttributes = () => {
  const [info, setInfo] = useState("Hover over the buttons below!");

  const handleShowData = (event) => {
    const fruit = event.target.getAttribute("data-fruit");
    setInfo(`🍎 You clicked on: ${fruit}`);
  };

  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          🏷️ HTML — Data Attributes
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          <strong className="text-blue-600">Data attributes</strong> allow you
          to store extra information (custom data) directly inside an HTML
          element. They are especially useful for adding metadata that
          JavaScript can use later.
        </p>

        <p className="text-lg mb-6">
          These attributes start with <strong>data-</strong> followed by your
          custom name, such as{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            data-user
          </code>{" "}
          or{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            data-id
          </code>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Syntax Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Syntax of Data Attributes
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<div data-key="value">Content</div>`}
        </pre>

        <p className="text-lg mb-6">
          The attribute name always starts with{" "}
          <strong>data-</strong>, followed by a custom name of your choice. You
          can access this data in JavaScript using{" "}
          <strong>dataset</strong> or{" "}
          <strong>getAttribute()</strong>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Example: Basic Data Attributes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example 1: Basic Use of Data Attributes
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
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

        <p className="text-lg mb-6">
          Here, each button has a <strong>data-fruit</strong> attribute. The
          JavaScript code uses <strong>dataset.fruit</strong> to access the
          value dynamically.
        </p>

        {/* Live Demo */}
        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8 text-center">
          <h3 className="text-xl font-semibold text-[#0d47a1] mb-4">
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

          <p className="text-lg font-medium text-[#1a5276]">{info}</p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Example: JS Access */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example 2: Accessing Data Attributes in JavaScript
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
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

        <p className="text-lg mb-6">
          ✅ The <strong>dataset</strong> property returns an object containing
          all custom data attributes. You can access each using dot notation.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Example 3: Using in Dynamic Content */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example 3: Using Data Attributes for Dynamic UI
        </h2>

        <p className="text-lg mb-4">
          Data attributes are great for adding metadata to HTML elements that
          JavaScript can later use to change content or behavior dynamically.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<li data-price="29.99" data-name="Headphones">Buy Now</li>

<script>
  const item = document.querySelector("li");
  console.log(item.dataset.price); // 29.99
  console.log(item.dataset.name);  // Headphones
</script>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Comparison Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📊 Comparison Table
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Feature</th>
              <th className="border border-gray-300 p-2">Description</th>
              <th className="border border-gray-300 p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">data-*</td>
              <td className="border p-2">Stores custom data in HTML</td>
              <td className="border p-2">&lt;div data-user="123"&gt;&lt;/div&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">dataset</td>
              <td className="border p-2">Accesses all data-* attributes in JS</td>
              <td className="border p-2">element.dataset.user</td>
            </tr>
            <tr>
              <td className="border p-2">getAttribute()</td>
              <td className="border p-2">Reads specific attribute manually</td>
              <td className="border p-2">element.getAttribute("data-user")</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Best Practices */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          💡 Best Practices for Data Attributes
        </h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Use <strong>data-*</strong> for storing non-essential info.</li>
          <li>✅ Use lowercase and hyphens (e.g., <code>data-user-id</code>).</li>
          <li>✅ Don’t use them for styling (use classes instead).</li>
          <li>✅ Avoid storing large data (keep values short).</li>
          <li>✅ Useful for JS-driven interactivity and analytics.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary
        </h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Data attributes store extra information within HTML tags.</li>
          <li>Access them using <strong>dataset</strong> or <strong>getAttribute()</strong>.</li>
          <li>They make JavaScript-driven UIs easier and cleaner.</li>
          <li>Use for small, custom metadata — not for layout or styling.</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default DataAttributes;
