import React from "react";

const CSSAdvancedFunctions = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚙️ Advanced CSS Functions — calc(), clamp() & Fluid Typography
        </h1>

        <p className="text-lg mb-4">
          Modern CSS provides powerful functions that help you create flexible, responsive,
          and dynamic layouts without JavaScript. In this lesson, you’ll learn how to use 
          <strong className="text-blue-600"> calc(), clamp(), min(), max() </strong> 
          and fluid typography techniques.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* CALC SECTION */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">🔹 1. The <code>calc()</code> Function</h2>

        <p className="text-lg mb-4">
          The <strong>calc()</strong> function allows you to perform mathematical operations 
          inside CSS. You can combine units like <code>px</code>, <code>%</code>, 
          <code>vh</code>, and <code>rem</code>.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`/* Syntax */
width: calc(100% - 50px);

/* Example */
padding: calc(1rem + 2vw);`}
        </pre>

        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6">
          <p className="text-blue-800">
            💡 Use <strong>calc()</strong> when mixing fixed + flexible sizes 
            (e.g., sidebar + content layout).
          </p>
        </div>

        <div className="bg-blue-200 p-6 rounded-lg mb-6" style={{ width: "calc(100% - 60px)" }}>
          <p className="text-[#0d47a1] font-semibold text-center">
            This box uses <code>width: calc(100% - 60px)</code>
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* CLAMP SECTION */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 2. The <code>clamp()</code> Function
        </h2>

        <p className="text-lg mb-4">
          <strong>clamp()</strong> lets you set a value that automatically stays within a 
          minimum and maximum range.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`/* Syntax */
clamp(min, preferred, max);

/* Example */
font-size: clamp(16px, 3vw, 32px);`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>Min:</strong> never go below this</li>
          <li><strong>Preferred:</strong> flexible value (usually vw)</li>
          <li><strong>Max:</strong> never exceed this</li>
        </ul>

        <div className="bg-green-50 p-6 rounded-lg mb-6">
          <p
            className="text-center font-bold"
            style={{ fontSize: "clamp(16px, 3vw, 36px)" }}
          >
            This text scales using <code>clamp()</code>
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* FLUID TYPOGRAPHY */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 3. Fluid Typography (Auto-scaling Text)
        </h2>

        <p className="text-lg mb-4">
          Fluid typography grows/shrinks automatically with the viewport using 
          <strong> viewport units (vw)</strong> + optional min/max limits.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`/* Pure fluid text */
font-size: 5vw;

/* Better: controlled fluid typography */
font-size: clamp(1rem, 2.5vw, 3rem);`}
        </pre>

        <div className="bg-purple-100 p-6 rounded-lg mb-6">
          <h1
            className="text-center font-bold text-purple-900"
            style={{ fontSize: "clamp(1.2rem, 4vw, 4rem)" }}
          >
            I'm Fluid Typography — Resize the screen!
          </h1>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* MIN/MAX FUNCTIONS */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 4. Extra: <code>min()</code> & <code>max()</code>
        </h2>

        <p className="text-lg mb-4">
          These functions choose the smaller or larger of two values.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`width: min(400px, 80%);
height: max(50vh, 300px);`}
        </pre>

        <div className="bg-yellow-100 p-6 rounded-lg mb-10">
          <div
            className="bg-yellow-300 p-6 rounded text-center"
            style={{ width: "min(400px, 80%)" }}
          >
            Box width = min(400px, 80%)
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary — Advanced CSS Functions
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-10">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Function</th>
              <th className="border border-gray-300 p-2">Purpose</th>
              <th className="border border-gray-300 p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">calc()</td>
              <td className="border p-2">Math operations in CSS</td>
              <td className="border p-2">width: calc(100% - 50px)</td>
            </tr>
            <tr>
              <td className="border p-2">clamp()</td>
              <td className="border p-2">Min + ideal + max value</td>
              <td className="border p-2">font-size: clamp(16px, 3vw, 32px)</td>
            </tr>
            <tr>
              <td className="border p-2">min()</td>
              <td className="border p-2">Chooses smallest value</td>
              <td className="border p-2">width: min(80%, 500px)</td>
            </tr>
            <tr>
              <td className="border p-2">max()</td>
              <td className="border p-2">Chooses largest value</td>
              <td className="border p-2">height: max(50vh, 200px)</td>
            </tr>
            <tr>
              <td className="border p-2">Fluid Typography</td>
              <td className="border p-2">Text grows with viewport</td>
              <td className="border p-2">font-size: 5vw</td>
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

export default CSSAdvancedFunctions;
