import React from "react";

const CSSBoxModel = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          📦 CSS Box Model — Margin, Padding, Border & Inspect with DevTools
        </h1>

        <p className="text-lg mb-4">
          Every element in CSS is treated as a **box**. The **Box Model** defines how these boxes are spaced and sized on the web page.
        </p>

        <div className="bg-yellow-100 p-4 rounded-lg mb-4">
          <p className="text-[#0d47a1] font-semibold">
            The box model consists of: <strong>Content → Padding → Border → Margin</strong>
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Diagram Explanation */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Understanding the Box Model</h2>

        <div className="relative bg-yellow-100 p-8 border-4 border-green-600 mb-6">
          <div className="bg-green-200 border-4 border-blue-600 p-6">
            <div className="bg-blue-200 border-4 border-pink-500 p-4 text-center font-semibold">
              Content Area
            </div>
          </div>
        </div>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>Content:</strong> The actual text or image inside the box.</li>
          <li><strong>Padding:</strong> Space between content and border (inside the box).</li>
          <li><strong>Border:</strong> Surrounds the padding and content.</li>
          <li><strong>Margin:</strong> Space outside the border — separates the element from others.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Example Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 CSS Example</h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`div {
  width: 200px;
  height: 100px;
  background-color: lightblue;
  padding: 20px;      /* inside space */
  border: 5px solid navy; /* visible outline */
  margin: 30px;       /* outer space */
}`}
        </pre>

        <div className="bg-gray-50 border border-gray-300 p-6 mb-6">
          <div
            style={{
              backgroundColor: "lightblue",
              padding: "20px",
              border: "5px solid navy",
              margin: "20px auto",
              width: "200px",
              height: "100px",
            }}
          >
            <p className="text-center text-[#1a5276] font-semibold">
              Box Example
            </p>
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Properties Explanation */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Margin</h2>
        <p className="text-lg mb-4">
          Margin adds space **outside** an element. It separates elements from others on the page.
        </p>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`div {
  margin: 40px; /* Adds space around the box */
}
h1 {
  margin-top: 10px;
  margin-bottom: 20px;
}`}
        </pre>

        <div className="bg-green-100 border border-green-400 p-4 mb-6">
          <div className="bg-green-300 p-6 mb-6 text-center rounded-lg">
            Margin Example — Space between boxes below
          </div>
          <div className="bg-green-400 p-6 text-center rounded-lg">
            Another Box
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Padding</h2>
        <p className="text-lg mb-4">
          Padding adds space **inside** the element, between its content and border.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`div {
  padding: 20px; /* Adds inner space */
}
p {
  padding-left: 15px;
  padding-right: 15px;
}`}
        </pre>

        <div className="bg-blue-100 border border-blue-400 p-8 rounded-lg mb-6">
          <p className="bg-blue-300 p-4 rounded text-center">
            Padding Example — text inside has space from the border
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Border</h2>
        <p className="text-lg mb-4">
          Borders outline the element. You can customize color, width, and style.
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>border-width</strong>: Sets border thickness.</li>
          <li><strong>border-color</strong>: Sets border color.</li>
          <li><strong>border-style</strong>: Defines the line style (solid, dotted, dashed, double).</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`div {
  border: 3px dashed red;
}

p {
  border: 5px double blue;
}`}
        </pre>

        <div className="flex flex-wrap gap-4 mb-6">
          <div className="p-4 border-2 border-red-500 border-dashed bg-red-100 rounded-lg flex-1 text-center">
            Dashed Border
          </div>
          <div className="p-4 border-4 border-blue-500 border-double bg-blue-100 rounded-lg flex-1 text-center">
            Double Border
          </div>
          <div className="p-4 border-2 border-green-600 border-solid bg-green-100 rounded-lg flex-1 text-center">
            Solid Border
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Inspect with DevTools */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 Inspecting Box Model with DevTools</h2>
        <p className="text-lg mb-4">
          To understand spacing and layout, use **Developer Tools** (DevTools) in your browser.
        </p>

        <ol className="list-decimal list-inside ml-4 mb-6 text-lg space-y-2">
          <li>Right-click any element on a webpage → click <strong>Inspect</strong>.</li>
          <li>In the DevTools panel, select the **Elements** tab.</li>
          <li>Click on an element — you'll see its **Box Model** diagram in the right sidebar.</li>
          <li>Hover over each section (margin, border, padding, content) — it will highlight on the page.</li>
          <li>You can even adjust values live to see layout changes instantly!</li>
        </ol>

        <div className="bg-gray-100 text-gray-700 text-center p-4 rounded-lg mb-6">
          💡 Tip: Chrome, Edge, and Firefox all have built-in DevTools for inspecting the box model.
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Box Model Summary</h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Property</th>
              <th className="border border-gray-300 p-2">Area</th>
              <th className="border border-gray-300 p-2">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">content</td>
              <td className="border p-2">Innermost area</td>
              <td className="border p-2">Where text or image appears</td>
            </tr>
            <tr>
              <td className="border p-2">padding</td>
              <td className="border p-2">Between content and border</td>
              <td className="border p-2">Adds inner spacing</td>
            </tr>
            <tr>
              <td className="border p-2">border</td>
              <td className="border p-2">Surrounds padding</td>
              <td className="border p-2">Defines visible outline</td>
            </tr>
            <tr>
              <td className="border p-2">margin</td>
              <td className="border p-2">Outside the border</td>
              <td className="border p-2">Adds outer spacing</td>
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

export default CSSBoxModel;
