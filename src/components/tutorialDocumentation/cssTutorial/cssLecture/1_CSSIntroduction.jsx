import React from "react";

const CSSIntroduction = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🎨 Introduction to CSS (Cascading Style Sheets)
        </h1>

        <p className="text-lg mb-4">
          <strong className="text-blue-600">CSS (Cascading Style Sheets)</strong> is a language used to describe the 
          <strong> appearance and layout </strong> of HTML elements on a webpage.  
          It controls how your web pages look — including <strong>colors, fonts, spacing, and positioning</strong>.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* What is CSS */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 What is CSS?</h2>
        <p className="text-lg mb-4">
          CSS is used to style and design web pages.  
          With CSS, you can make your website more attractive by changing text color, background color, layouts, and much more.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`/* Example: Basic CSS */
body {
  background-color: lightblue;
}

h1 {
  color: darkblue;
  text-align: center;
}`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* How to Link CSS */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 How to Link CSS to HTML</h2>
        <p className="text-lg mb-4">
          You can add CSS to your HTML in three ways:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>Inline CSS:</strong> CSS written inside an HTML tag using the <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">style</code> attribute.</li>
          <li><strong>Internal CSS:</strong> CSS written inside the <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;style&gt;</code> tag within the HTML file.</li>
          <li><strong>External CSS:</strong> CSS written in a separate <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">.css</code> file and linked to the HTML document.</li>
        </ul>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">✅ Example 1: Inline CSS</h3>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<h1 style="color: green; text-align: center;">Welcome to CSS</h1>`}
        </pre>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">✅ Example 2: Internal CSS</h3>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<html>
<head>
  <style>
    body {
      background-color: lightyellow;
    }
    h1 {
      color: red;
    }
  </style>
</head>
<body>
  <h1>Hello CSS!</h1>
</body>
</html>`}
        </pre>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">✅ Example 3: External CSS</h3>
        <p className="text-lg mb-4">
          Create a separate file called <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">style.css</code> and link it using the{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;link&gt;</code> tag inside the{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;head&gt;</code> section of HTML.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<!-- HTML File -->
<html>
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Welcome to My Website</h1>
</body>
</html>

<!-- style.css File -->
body {
  background-color: pink;
}

h1 {
  color: purple;
  text-align: center;
}`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Changing Text & Background Color */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Changing Text and Background Colors
        </h2>
        <p className="text-lg mb-4">
          You can use the <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">color</code> property to change text color and{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">background-color</code> property to change the background.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`h1 {
  color: blue;
  background-color: yellow;
}

p {
  color: white;
  background-color: black;
}`}
        </pre>

        <div className="bg-yellow-200 text-blue-700 text-lg p-4 rounded-lg mb-4">
          <p>👀 Example: This text has blue color on a yellow background.</p>
        </div>

        <div className="bg-black text-white text-lg p-4 rounded-lg mb-6">
          <p>👀 Example: White text on a black background.</p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 CSS Summary</h2>
        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Property</th>
              <th className="border border-gray-300 p-2">Description</th>
              <th className="border border-gray-300 p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">color</td>
              <td className="border p-2">Changes the text color</td>
              <td className="border p-2">color: red;</td>
            </tr>
            <tr>
              <td className="border p-2">background-color</td>
              <td className="border p-2">Changes the background color</td>
              <td className="border p-2">background-color: lightblue;</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;link&gt;</td>
              <td className="border p-2">Links external CSS file</td>
              <td className="border p-2">&lt;link rel="stylesheet" href="style.css"&gt;</td>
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

export default CSSIntroduction;
