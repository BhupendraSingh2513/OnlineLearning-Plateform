import React from "react";

const CSSColorsFontsText = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🎨 CSS Colors, Fonts & Text Styling
        </h1>

        <p className="text-lg mb-4">
          In this lesson, we’ll explore how to style text, apply fonts, and use different color systems in CSS to make your webpage visually appealing.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* COLORS SECTION */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 CSS Color Systems
        </h2>

        <p className="text-lg mb-4">
          CSS allows you to define colors using several systems:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>Color Name:</strong> e.g., <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">red</code>, <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">blue</code></li>
          <li><strong>HEX Code:</strong> e.g., <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">#ff5733</code></li>
          <li><strong>RGB:</strong> e.g., <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">rgb(255, 87, 51)</code></li>
          <li><strong>RGBA (with transparency):</strong> e.g., <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">rgba(255, 87, 51, 0.5)</code></li>
          <li><strong>HSL:</strong> e.g., <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">hsl(9, 100%, 60%)</code></li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`/* Examples of color systems */
h1 {
  color: red;              /* color name */
}
p {
  color: #1a5276;          /* HEX */
}
h2 {
  color: rgb(255, 0, 0);   /* RGB */
}
div {
  background-color: rgba(255, 0, 0, 0.2); /* RGBA */
}`}
        </pre>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 text-center rounded-lg" style={{ backgroundColor: "#ff5733", color: "white" }}>#ff5733</div>
          <div className="p-4 text-center rounded-lg" style={{ backgroundColor: "rgb(60,179,113)", color: "white" }}>rgb(60,179,113)</div>
          <div className="p-4 text-center rounded-lg" style={{ backgroundColor: "hsl(200,80%,50%)", color: "white" }}>hsl(200,80%,50%)</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* FONTS SECTION */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 CSS Fonts and Google Fonts
        </h2>

        <p className="text-lg mb-4">
          You can style text using the <strong>font-family</strong> property.  
          CSS supports system fonts and external fonts such as <strong>Google Fonts</strong>.
        </p>

        <h3 className="text-xl font-semibold text-[#0d47a1] mb-2">✅ Using Google Fonts</h3>
        <p className="text-lg mb-4">
          You can import fonts from Google Fonts either via a <strong>&lt;link&gt;</strong> tag or an <strong>@import</strong> rule.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<!-- Link Google Font in HTML -->
<link href="https://fonts.googleapis.com/css2?family=Poppins&display=swap" rel="stylesheet">

/* Use in CSS */
body {
  font-family: 'Poppins', sans-serif;
}`}
        </pre>

        <p className="text-lg mb-4">
          Here’s an example of how different fonts affect the text:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-gray-100 rounded-lg" style={{ fontFamily: "serif" }}>
            <p className="text-lg">Serif Font Example</p>
          </div>
          <div className="p-4 bg-gray-100 rounded-lg" style={{ fontFamily: "sans-serif" }}>
            <p className="text-lg">Sans-serif Font Example</p>
          </div>
          <div className="p-4 bg-gray-100 rounded-lg" style={{ fontFamily: "monospace" }}>
            <p className="text-lg">Monospace Font Example</p>
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* TEXT STYLING SECTION */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Text Properties and Spacing
        </h2>

        <p className="text-lg mb-4">
          CSS provides many properties to control text appearance, spacing, and alignment.
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>color:</strong> Sets the text color.</li>
          <li><strong>font-size:</strong> Adjusts text size.</li>
          <li><strong>font-weight:</strong> Controls boldness (normal, bold, 100–900).</li>
          <li><strong>text-align:</strong> Aligns text (left, center, right).</li>
          <li><strong>letter-spacing:</strong> Space between letters.</li>
          <li><strong>word-spacing:</strong> Space between words.</li>
          <li><strong>line-height:</strong> Space between lines of text.</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`h1 {
  text-align: center;
  font-size: 30px;
  letter-spacing: 2px;
  word-spacing: 5px;
  line-height: 1.8;
}`}
        </pre>

        <div className="p-6 bg-blue-50 rounded-lg mb-6">
          <h2 className="text-blue-700 text-2xl font-semibold mb-2" style={{ letterSpacing: "2px", wordSpacing: "6px", lineHeight: "1.8" }}>
            Example: Text with Spacing and Alignment
          </h2>
          <p className="text-gray-700">
            This text demonstrates how spacing between words and letters improves readability and presentation on a webpage.
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary — Colors, Fonts & Text
        </h2>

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
              <td className="border p-2">Changes text color</td>
              <td className="border p-2">color: red;</td>
            </tr>
            <tr>
              <td className="border p-2">font-family</td>
              <td className="border p-2">Sets the font type</td>
              <td className="border p-2">font-family: 'Poppins', sans-serif;</td>
            </tr>
            <tr>
              <td className="border p-2">letter-spacing</td>
              <td className="border p-2">Space between letters</td>
              <td className="border p-2">letter-spacing: 2px;</td>
            </tr>
            <tr>
              <td className="border p-2">word-spacing</td>
              <td className="border p-2">Space between words</td>
              <td className="border p-2">word-spacing: 5px;</td>
            </tr>
            <tr>
              <td className="border p-2">line-height</td>
              <td className="border p-2">Space between lines</td>
              <td className="border p-2">line-height: 1.6;</td>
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

export default CSSColorsFontsText;
