import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const FloatAndClear = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-colors duration-300
      ${darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-colors duration-300
        ${darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"}`}
      >

        {/* TITLE */}
        <h1 className="text-3xl sm:text-4xl text-center font-bold text-[#1a5276] mb-8">
          🏗️ Float & Clear — Legacy CSS Layout System
        </h1>

        <p className="text-lg mb-4">
          Before Flexbox and Grid existed, websites used <strong>float</strong> for layout.
          Originally, float was designed for wrapping text around images—not building layouts—
          but developers used it for multi-column layouts.
        </p>

        <div className="bg-yellow-100 p-4 rounded-lg text-yellow-800 font-semibold mb-6">
          ⚠️ Today float is rarely used for layout, but it is still important to understand for old codebases.
        </div>

        <hr className="border-gray-300 my-8" />

        {/* FLOAT BASICS */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">1️⃣ What is float?</h2>

        <p className="text-lg mb-4">
          <strong>float</strong> moves an element to the left or right and lets inline content wrap around it
          (like text wrapping around an image).
        </p>

        <ul className="list-disc ml-6 text-lg mb-6">
          <li><strong>float: left</strong> — move element to left side</li>
          <li><strong>float: right</strong> — move element to right side</li>
          <li><strong>float: none</strong> — default</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`img {
  float: left;
  margin-right: 20px;
}`}
        </pre>

        {/* DEMO FLOAT LEFT */}
        <div className="bg-gray-100 p-4 rounded mb-10">
          <img
            src="https://via.placeholder.com/120"
            alt="float-demo"
            className="float-left mr-4 mb-2 rounded"
          />
          <p>
            This text wraps around the image because the image is floated to the left using
            <strong> float: left</strong>. This is how newspapers and older websites placed images beside text.
          </p>
          <div className="clear-both"></div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* FLOAT FOR COLUMNS */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">2️⃣ Float for Columns (Old Layout Trick)</h2>

        <p className="text-lg mb-4">
          Before Flexbox/Grid, developers built multi-column layouts using float.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`.column {
  width: 30%;
  float: left;
  margin-right: 2%;
}`}
        </pre>

        {/* DEMO FLOAT COLUMNS */}
        <div className="bg-gray-100 p-4 rounded mb-10">
          <div className="float-left bg-blue-300 p-4 w-1/3 rounded mr-2 mb-2 text-center">
            Column 1
          </div>
          <div className="float-left bg-blue-400 p-4 w-1/3 rounded mr-2 mb-2 text-center">
            Column 2
          </div>
          <div className="float-left bg-blue-500 p-4 w-1/3 rounded mb-2 text-center">
            Column 3
          </div>

          <div className="clear-both"></div>
        </div>

        <p className="text-lg mb-6">
          This method caused many layout issues, which is why Flexbox and Grid replaced float-based layouts.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* CLEAR SECTION */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">3️⃣ clear — Stop Floating Behavior</h2>

        <p className="text-lg mb-4">
          When an element is floated, the next elements may wrap around it.
          <strong> clear </strong> is used to prevent that.
        </p>

        <ul className="list-disc ml-6 text-lg mb-6">
          <li><strong>clear: left</strong> — stop floating left elements</li>
          <li><strong>clear: right</strong> — stop floating right elements</li>
          <li><strong>clear: both</strong> — stop all floats</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`.footer {
  clear: both;
}`}
        </pre>

        {/* DEMO CLEAR */}
        <div className="bg-gray-100 p-4 rounded mb-10">
          <div className="float-left bg-green-300 p-4 w-1/3 rounded mr-2 mb-4">
            Floated Box
          </div>

          <div className="clear-both bg-green-500 p-4 rounded text-white text-center">
            I appear BELOW floats because of <strong>clear: both</strong>
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* MODERN ALTERNATIVES */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">
          4️⃣ Float vs Modern Layouts
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border p-2">Technique</th>
              <th className="border p-2">Used For</th>
              <th className="border p-2">Modern Replacement</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">float</td>
              <td className="border p-2">Text wrap, old layouts</td>
              <td className="border p-2">Flexbox / Grid</td>
            </tr>
            <tr>
              <td className="border p-2">clear</td>
              <td className="border p-2">Stop float effects</td>
              <td className="border p-2">No longer needed</td>
            </tr>
          </tbody>
        </table>

        <div className="bg-blue-50 p-4 rounded-lg text-blue-700 font-semibold mb-6">
          Modern layouts should always use <strong>Flexbox</strong> or <strong>Grid</strong>.
          Float is now used almost only for text wrapping.
        </div>

        {/* FOOTER */}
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

export default FloatAndClear;
