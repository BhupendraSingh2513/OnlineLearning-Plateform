import React from "react";

const CSSSelectors = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🎯 CSS Selectors
        </h1>

        <p className="text-lg mb-4">
          <strong className="text-blue-600">CSS Selectors:-</strong>
          <strong> Selectors</strong> are used to target HTML elements you want to style.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* CSS Syntax Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">Syntax</h2>
        <p className="text-lg mb-4">
          A CSS rule is made up of two main parts: a <strong>selector</strong> and a <strong>declaration block</strong>.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`selector {
  property: value;
}`}</pre>

        <p className="text-lg mb-4">
          Each <strong>property</strong> defines a style feature (like color or font size),  
          and the <strong>value</strong> sets how it should appear.
        </p>

        <div className="bg-blue-50 text-blue-700 p-4 rounded-lg mb-6">
          <p>Example:</p>
          <pre className="text-[#d63384] mt-2">
{`p {
  color: red;
  font-size: 20px;
}`}
          </pre>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Selectors Introduction */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 CSS Selectors
        </h2>
        <p className="text-lg mb-4">
          Selectors are used to target the HTML elements you want to style.  
          Let’s explore the most common types: <strong>element</strong>, <strong>class</strong>, and <strong>ID</strong> selectors.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Element Selector */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">1️⃣ Element Selector</h2>
        <p className="text-lg mb-4">
          Targets all elements of a specific HTML tag.  
          Example: Styling all <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;p&gt;</code> tags.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`p {
  color: green;
  font-size: 18px;
}`}
        </pre>

        <div className="border border-gray-300 rounded-lg p-4 mb-6">
          <p className="text-green-700 text-lg">
            Example Output: This paragraph is styled using an <strong>element selector</strong>.
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Class Selector */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">2️⃣ Class Selector</h2>
        <p className="text-lg mb-4">
          Targets elements that have a specific <strong>class</strong> attribute.  
          You create a class selector using a <strong>dot (.)</strong> before the class name.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`.highlight {
  color: white;
  background-color: purple;
  padding: 5px;
}`}
        </pre>

        <div className="border border-gray-300 rounded-lg p-4 mb-6">
          <p className="text-white bg-purple-600 px-3 py-1 rounded inline-block">
            Example Output: Styled using a <strong>class selector</strong>.
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* ID Selector */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">3️⃣ ID Selector</h2>
        <p className="text-lg mb-4">
          Targets one unique element with a specific <strong>ID</strong> attribute.  
          You create an ID selector using a <strong>hash (#)</strong> symbol.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`#special {
  color: blue;
  background-color: lightyellow;
  font-weight: bold;
}`}
        </pre>

        <div className="border border-gray-300 rounded-lg p-4 mb-6">
          <p className="text-blue-700 bg-yellow-100 px-3 py-1 rounded inline-block font-semibold">
            Example Output: Styled using an <strong>ID selector</strong>.
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Practice Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🧠 Practice Time
        </h2>
        <p className="text-lg mb-4">
          Try writing your own CSS to practice selectors:
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`/* Practice Task */
1. Make all <h1> elements red.
2. Give class "note" a yellow background.
3. Make ID "footer" text center aligned and gray.
`}
        </pre>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-8 overflow-x-auto">
{`h1 {
  color: red;
}

.note {
  background-color: yellow;
  padding: 10px;
}

#footer {
  text-align: center;
  color: gray;
}`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Summary Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Selector Summary</h2>
        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Selector Type</th>
              <th className="border border-gray-300 p-2">Symbol</th>
              <th className="border border-gray-300 p-2">Example</th>
              <th className="border border-gray-300 p-2">Targets</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Element</td>
              <td className="border p-2">(none)</td>
              <td className="border p-2">p {`{ color: green; }`}</td>
              <td className="border p-2">All &lt;p&gt; tags</td>
            </tr>
            <tr>
              <td className="border p-2">Class</td>
              <td className="border p-2">.</td>
              <td className="border p-2">.highlight {`{ color: white; }`}</td>
              <td className="border p-2">Elements with class="highlight"</td>
            </tr>
            <tr>
              <td className="border p-2">ID</td>
              <td className="border p-2">#</td>
              <td className="border p-2">#special {`{ color: blue; }`}</td>
              <td className="border p-2">Element with id="special"</td>
            </tr>
          </tbody>
        </table>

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

export default CSSSelectors;
