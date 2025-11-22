import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const PositioningDetailed = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 ${
        darkMode ? "bg-[#0d1117] text-gray-200" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg p-10 sm:p-12 rounded-none sm:rounded-xl border-t-4 transition-all duration-300 ${
          darkMode
            ? "bg-[#111827] border-[#4da3ff]"
            : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-8 transition-all duration-300 ${
            darkMode ? "text-[#4da3ff]" : "text-[#1a5276]"
          }`}
        >
          📌 CSS Positioning (Detailed) — relative, absolute, fixed & sticky
        </h1>

        <p className="text-lg mb-4">
          Positioning controls exactly where an element appears on the webpage.  
          You can move elements using: <strong>top, right, bottom, left, z-index</strong>.  
          Each position type behaves differently.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* static */}
        <h2
          className={`text-2xl font-bold mb-3 transition-all duration-300 ${
            darkMode ? "text-[#4da3ff]" : "text-[#0d47a1]"
          }`}
        >
          1️⃣ position: static (Default)
        </h2>

        <p className="text-lg mb-4">
          This is the default value for all elements.  
          Elements follow **normal document flow**.
        </p>

        <p
          className={`p-4 rounded-lg mb-4 ${
            darkMode ? "bg-yellow-900 text-yellow-200" : "bg-yellow-100"
          }`}
        >
          ⚠️ <strong>top, left, right, bottom do NOT work</strong> with static.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto transition-all duration-300 ${
            darkMode
              ? "bg-[#1f2937] text-pink-400"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`div {
  position: static;
}`}
        </pre>

        <div
          className={`p-4 rounded-lg mb-10 ${
            darkMode ? "bg-gray-700" : "bg-gray-200"
          }`}
        >
          <div className="bg-blue-300 p-4 mb-2">Static Box 1</div>
          <div className="bg-blue-400 p-4">Static Box 2</div>
        </div>

        <hr className="border-gray-500 my-8" />

        {/* relative */}
        <h2
          className={`text-2xl font-bold mb-3 ${
            darkMode ? "text-[#4da3ff]" : "text-[#0d47a1]"
          }`}
        >
          2️⃣ position: relative
        </h2>

        <p className="text-lg mb-4">
          Relative elements stay in NORMAL flow, but you can move them without affecting other elements.
        </p>

        <p
          className={`p-4 rounded-lg mb-4 ${
            darkMode ? "bg-blue-900 text-blue-200" : "bg-blue-100"
          }`}
        >
          ✔ Moves relative to its original position  
          ✔ Leaves its original space reserved
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto ${
            darkMode
              ? "bg-[#1f2937] text-pink-400"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`div {
  position: relative;
  top: 20px;
  left: 40px;
}`}
        </pre>

        <div className="relative bg-blue-200 p-4 w-64 mb-10 left-6 top-4 rounded shadow">
          I am moved using <strong>relative</strong> (top + left)
        </div>

        <hr className="border-gray-500 my-8" />

        {/* absolute */}
        <h2
          className={`text-2xl font-bold mb-3 ${
            darkMode ? "text-[#4da3ff]" : "text-[#0d47a1]"
          }`}
        >
          3️⃣ position: absolute
        </h2>

        <p className="text-lg mb-4">
          Absolute elements are removed from normal flow.
        </p>

        <ul className="list-disc ml-6 mb-4 text-lg">
          <li>Placed relative to the nearest positioned ancestor</li>
          <li>If no parent positioned → viewport is reference</li>
        </ul>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto ${
            darkMode
              ? "bg-[#1f2937] text-pink-400"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`.parent {
  position: relative;
}
.child {
  position: absolute;
}`}
        </pre>
        
        <div
          className={`relative p-6 rounded-lg mb-10 h-48 border ${
            darkMode
              ? "bg-green-900 border-green-600"
              : "bg-green-100 border-green-400"
          }`}
        >
          <p className="mb-2 font-semibold">Parent (relative)</p>
          <div className="bg-green-400 p-4 absolute top-4 right-4 rounded-md text-white font-semibold">
            Absolute Child
          </div>
        </div>

        <p
          className={`p-4 rounded-lg mb-8 ${
            darkMode ? "bg-yellow-900 text-yellow-200" : "bg-yellow-100"
          }`}
        >
          ⚠️ Parent must have <strong>position: relative</strong> for proper alignment.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* fixed */}
        <h2
          className={`text-2xl font-bold mb-3 ${
            darkMode ? "text-[#4da3ff]" : "text-[#0d47a1]"
          }`}
        >
          4️⃣ position: fixed
        </h2>

        <p className="text-lg mb-4">
          Stays fixed on screen even while scrolling.
        </p>

        <ul className="list-disc ml-6 mb-4 text-lg">
          <li>Fixed to the viewport</li>
        </ul>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto ${
            darkMode
              ? "bg-[#1f2937] text-pink-400"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`div {
  position: fixed;
  bottom: 20px;
  right: 20px;
}`}
        </pre>

        <div className="p-3 bg-[#1a5276] text-white rounded fixed bottom-10 right-6 shadow-lg">
          I stay fixed while scrolling 👋
        </div>

        <div className="h-60"></div>
        <div className="h-60"></div>
        <div className="h-60"></div>

        <hr className="border-gray-500 my-8" />

        {/* sticky */}
        <h2
          className={`text-2xl font-bold mb-3 ${
            darkMode ? "text-[#4da3ff]" : "text-[#0d47a1]"
          }`}
        >
          5️⃣ position: sticky
        </h2>

        <p className="text-lg mb-4">
          Acts like relative → until scroll → then fixed.
        </p>

        <p
          className={`p-4 rounded-lg mb-4 ${
            darkMode ? "bg-yellow-900 text-yellow-200" : "bg-yellow-100"
          }`}
        >
          Sticky Header — scroll to see effect
        </p>

        <div className="sticky top-0 bg-yellow-300 p-4 font-semibold text-center rounded shadow mb-10">
          Sticky Header
        </div>

        <div className="h-72 bg-gray-100 p-4 rounded-lg mb-10">
          Scroll to activate sticky...
        </div>

        <hr className="border-gray-500 my-8" />

        {/* Z-index */}
        <h2
          className={`text-2xl font-bold mb-3 ${
            darkMode ? "text-[#4da3ff]" : "text-[#0d47a1]"
          }`}
        >
          🎯 Bonus: z-index (Layer Order)
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto ${
            darkMode
              ? "bg-[#1f2937] text-pink-400"
              : "bg-gray-100 text-[#d63384]"
          }`}
        >
{`.box1 { z-index: 5; }
.box2 { z-index: 10; }`}
        </pre>

        <div className="relative h-40 mb-10">
          <div className="absolute bg-red-300 p-6 w-40 text-center rounded z-10 left-10 top-10">
            z-index 10
          </div>
          <div className="absolute bg-blue-300 p-6 w-40 text-center rounded z-0 left-20 top-20">
            z-index 0
          </div>
        </div>

        <hr className="border-gray-500 my-8" />

        {/* Comparison Table */}
        <h2
          className={`text-2xl font-bold mb-4 ${
            darkMode ? "text-[#4da3ff]" : "text-[#0d47a1]"
          }`}
        >
          📋 Final Comparison Table
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-10 ${
            darkMode
              ? "border-gray-600 bg-[#1e293b] text-gray-200"
              : "border border-gray-300 text-black"
          }`}
        >
          <thead
            className={`${
              darkMode ? "bg-[#4da3ff] text-black" : "bg-[#1a5276] text-white"
            }`}
          >
            <tr>
              <th className="border p-2">Position Type</th>
              <th className="border p-2">Moves?</th>
              <th className="border p-2">Stays in Flow?</th>
              <th className="border p-2">Reference Point</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">static</td>
              <td className="border p-2">❌</td>
              <td className="border p-2">✅</td>
              <td className="border p-2">Normal flow</td>
            </tr>
            <tr>
              <td className="border p-2">relative</td>
              <td className="border p-2">✔</td>
              <td className="border p-2">✔</td>
              <td className="border p-2">Itself</td>
            </tr>
            <tr>
              <td className="border p-2">absolute</td>
              <td className="border p-2">✔</td>
              <td className="border p-2">❌</td>
              <td className="border p-2">Positioned parent</td>
            </tr>
            <tr>
              <td className="border p-2">fixed</td>
              <td className="border p-2">✔</td>
              <td className="border p-2">❌</td>
              <td className="border p-2">Viewport</td>
            </tr>
            <tr>
              <td className="border p-2">sticky</td>
              <td className="border p-2">After scroll</td>
              <td className="border p-2">Partial</td>
              <td className="border p-2">Viewport threshold</td>
            </tr>
          </tbody>
        </table>

        {/* Footer */}
        <footer className="text-center text-sm mt-10">
          <p>
            <strong
              className={`${
                darkMode ? "text-[#4da3ff]" : "text-blue-600"
              }`}
            >
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
            <strong
              className={`${
                darkMode ? "text-[#4da3ff]" : "text-blue-600"
              }`}
            >
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default PositioningDetailed;
