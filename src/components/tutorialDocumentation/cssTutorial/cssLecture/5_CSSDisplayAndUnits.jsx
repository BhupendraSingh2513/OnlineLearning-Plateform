import React from "react";

const CSSDisplayAndUnits = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🧩 CSS Display & Units — px, %, em, rem, vh, vw, Block vs Inline
        </h1>

        <p className="text-lg mb-4">
          CSS <strong>Display</strong> property defines how an element is displayed on the page, while <strong>Units</strong> define measurement and sizing.  
          Together, they control the structure and responsiveness of your layout.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Display Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 CSS Display Property
        </h2>
        <p className="text-lg mb-4">
          The <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">display</code> property specifies the display behavior (type of rendering box) of an element.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`/* Common display values */
display: block;        /* Starts on a new line */
display: inline;       /* Stays in the same line */
display: inline-block; /* Same line, but respects width/height */`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>block:</strong> Takes up the full width available and starts on a new line (e.g. div, p, h1).</li>
          <li><strong>inline:</strong> Takes up only as much width as needed (e.g. span, a).</li>
          <li><strong>inline-block:</strong> Behaves like inline but allows height and width control.</li>
        </ul>

        {/* Examples */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">Example:</h3>
          <div className="mb-4">
            <p className="text-lg mb-2 font-semibold">Block Elements (div, p):</p>
            <div className="bg-blue-300 p-4 mb-2 w-full">Div 1 (block)</div>
            <div className="bg-blue-400 p-4 mb-2 w-full">Div 2 (block)</div>
          </div>

          <div className="mb-4">
            <p className="text-lg mb-2 font-semibold">Inline Elements (span):</p>
            <div className="bg-yellow-100 p-3">
              <span className="bg-yellow-300 px-3 py-1">Span 1</span>
              <span className="bg-yellow-400 px-3 py-1">Span 2</span>
              <span className="bg-yellow-500 px-3 py-1">Span 3</span>
            </div>
          </div>

          <div>
            <p className="text-lg mb-2 font-semibold">Inline-block Elements:</p>
            <div className="bg-green-100 p-3">
              <span className="bg-green-400 inline-block w-24 h-10 text-center align-middle leading-10 rounded-md mx-1">Box 1</span>
              <span className="bg-green-500 inline-block w-24 h-10 text-center align-middle leading-10 rounded-md mx-1">Box 2</span>
              <span className="bg-green-600 inline-block w-24 h-10 text-center align-middle leading-10 rounded-md mx-1">Box 3</span>
            </div>
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* CSS Units */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 CSS Units
        </h2>

        <p className="text-lg mb-4">
          CSS units define the size of elements. There are two main types:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>Absolute Units:</strong> Fixed size — e.g., <code>px</code>, <code>cm</code>, <code>mm</code>.</li>
          <li><strong>Relative Units:</strong> Based on other elements or viewport — e.g., <code>%</code>, <code>em</code>, <code>rem</code>, <code>vh</code>, <code>vw</code>.</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`/* Examples of CSS units */
h1 {
  font-size: 24px;   /* Absolute */
}
p {
  width: 50%;        /* Relative to parent width */
}
div {
  font-size: 1.5em;  /* Relative to parent font size */
}
h2 {
  font-size: 2rem;   /* Relative to root (html) font size */
}
section {
  height: 100vh;     /* 100% of viewport height */
  width: 100vw;      /* 100% of viewport width */
}`}
        </pre>

        {/* Live Demo Section */}
        <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">💡 Examples:</h3>

        <div className="bg-gray-50 p-6 rounded-lg mb-6">
          <div className="bg-blue-200 p-4 mb-4 w-[200px] text-center">200px Width</div>
          <div className="bg-blue-300 p-4 mb-4 w-1/2 text-center">50% Width</div>
          <div className="bg-green-300 p-4 mb-4 text-center text-base" style={{ fontSize: "1.5em" }}>
            Font-size: 1.5em (relative to parent)
          </div>
          <div className="bg-green-400 p-4 mb-4 text-center" style={{ fontSize: "2rem" }}>
            Font-size: 2rem (relative to root)
          </div>
          <div className="bg-yellow-200 text-center p-4" style={{ height: "20vh" }}>
            Height: 20vh (20% of viewport height)
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Unit Descriptions */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📏 Common CSS Units
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Unit</th>
              <th className="border border-gray-300 p-2">Type</th>
              <th className="border border-gray-300 p-2">Description</th>
              <th className="border border-gray-300 p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">px</td>
              <td className="border p-2">Absolute</td>
              <td className="border p-2">Fixed pixel size (does not change)</td>
              <td className="border p-2">width: 200px;</td>
            </tr>
            <tr>
              <td className="border p-2">%</td>
              <td className="border p-2">Relative</td>
              <td className="border p-2">Percentage of parent element</td>
              <td className="border p-2">width: 50%;</td>
            </tr>
            <tr>
              <td className="border p-2">em</td>
              <td className="border p-2">Relative</td>
              <td className="border p-2">Relative to parent font size</td>
              <td className="border p-2">font-size: 1.5em;</td>
            </tr>
            <tr>
              <td className="border p-2">rem</td>
              <td className="border p-2">Relative</td>
              <td className="border p-2">Relative to root (html) font size</td>
              <td className="border p-2">font-size: 2rem;</td>
            </tr>
            <tr>
              <td className="border p-2">vh</td>
              <td className="border p-2">Relative</td>
              <td className="border p-2">1% of viewport height</td>
              <td className="border p-2">height: 50vh;</td>
            </tr>
            <tr>
              <td className="border p-2">vw</td>
              <td className="border p-2">Relative</td>
              <td className="border p-2">1% of viewport width</td>
              <td className="border p-2">width: 80vw;</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* DevTools Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔍 Inspecting Display with DevTools</h2>
        <p className="text-lg mb-4">
          Use <strong>Inspect Element</strong> in your browser to view how each element’s <code>display</code> and <code>box size</code> behave:
        </p>
        <ol className="list-decimal list-inside ml-4 mb-6 text-lg space-y-2">
          <li>Right-click an element → Click <strong>Inspect</strong>.</li>
          <li>In the <strong>Elements</strong> tab, hover over it to see box boundaries.</li>
          <li>Check the <strong>display</strong> property in the “Styles” panel.</li>
          <li>Try changing <code>display: block</code> to <code>inline</code> live to see differences.</li>
        </ol>

        <div className="bg-gray-100 text-center text-gray-700 p-4 rounded-lg">
          💡 Tip: Experiment with “display” in DevTools to understand spacing and layout better.
        </div>

        <hr className="border-gray-300 my-8" />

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

export default CSSDisplayAndUnits;
