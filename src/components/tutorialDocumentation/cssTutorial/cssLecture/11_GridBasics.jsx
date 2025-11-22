import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const GridBasics = () => {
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
          🧩 CSS Grid Basics — grid-template-columns & gap
        </h1>

        <p className="text-lg mb-4">
          CSS Grid is a two-dimensional layout system used for creating advanced layouts.
          Unlike Flexbox (1D), Grid allows control over **rows and columns together**.
        </p>

        <div className="bg-blue-100 p-4 rounded-lg text-[#0d47a1] font-semibold mb-6">
          In this first Grid lesson you will learn:<br />
          ✔ How to create columns with <strong>grid-template-columns</strong> <br />
          ✔ How to add spacing using <strong>gap</strong>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* ============================= GRID TEMPLATE COLUMNS ============================= */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">
          1️⃣ grid-template-columns
        </h2>

        <p className="text-lg mb-4">
          This property defines how many **columns** the grid will have and their **widths**.
        </p>

        <h3 className="text-xl font-semibold mb-2">🔹 Example 1 — 3 Equal Columns</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-4 overflow-x-auto">
{`container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}`}
        </pre>

        {/* DEMO 3 COLUMNS */}
        <div className="grid grid-cols-3 gap-4 bg-gray-100 p-4 rounded mb-10">
          <div className="bg-blue-300 p-4 rounded text-center">1</div>
          <div className="bg-blue-400 p-4 rounded text-center">2</div>
          <div className="bg-blue-500 p-4 rounded text-center">3</div>
        </div>

        <h3 className="text-xl font-semibold mb-2">🔹 Example 2 — Different Column Widths</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-4 overflow-x-auto">
{`container {
  display: grid;
  grid-template-columns: 200px 1fr 2fr;
}`}
        </pre>

        {/* DEMO MIXED COLUMNS */}
        <div className="grid grid-cols-[200px_1fr_2fr] gap-4 bg-gray-100 p-4 rounded mb-10">
          <div className="bg-purple-300 p-4 rounded text-center">200px</div>
          <div className="bg-purple-400 p-4 rounded text-center">1fr</div>
          <div className="bg-purple-500 p-4 rounded text-center">2fr</div>
        </div>

        <h3 className="text-xl font-semibold mb-2">🔹 Example 3 — repeat() Function</h3>

        <p className="text-lg mb-4">
          Repeat allows creating multiple columns quickly.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-4 overflow-x-auto">
{`container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}`}
        </pre>

        {/* DEMO REPEAT */}
        <div className="grid grid-cols-4 gap-4 bg-gray-100 p-4 rounded mb-10">
          <div className="bg-green-300 p-4 rounded text-center">1</div>
          <div className="bg-green-400 p-4 rounded text-center">2</div>
          <div className="bg-green-500 p-4 rounded text-center">3</div>
          <div className="bg-green-600 p-4 rounded text-center">4</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* ============================= GAP ============================= */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">
          2️⃣ gap (Spacing between rows & columns)
        </h2>

        <p className="text-lg mb-4">
          Gap adds spacing between grid items — no need for margin hacks.
        </p>

        <ul className="list-disc ml-6 text-lg mb-6">
          <li><strong>gap</strong> — space between rows and columns</li>
          <li><strong>column-gap</strong> — horizontal spacing</li>
          <li><strong>row-gap</strong> — vertical spacing</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-4 overflow-x-auto">
{`container {
  display: grid;
  gap: 20px;
}`}
        </pre>

        {/* DEMO GAP */}
        <div className="grid grid-cols-3 gap-6 bg-yellow-50 p-6 rounded mb-10">
          <div className="bg-yellow-300 p-4 rounded text-center">A</div>
          <div className="bg-yellow-400 p-4 rounded text-center">B</div>
          <div className="bg-yellow-500 p-4 rounded text-center">C</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* SUMMARY TABLE */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">📋 Summary Table</h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border p-2">Property</th>
              <th className="border p-2">Function</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">grid-template-columns</td>
              <td className="border p-2">Number & size of columns</td>
              <td className="border p-2">1fr 1fr 1fr</td>
            </tr>
            <tr>
              <td className="border p-2">repeat()</td>
              <td className="border p-2">Shortcut for many columns</td>
              <td className="border p-2">repeat(3, 1fr)</td>
            </tr>
            <tr>
              <td className="border p-2">gap</td>
              <td className="border p-2">Spacing between items</td>
              <td className="border p-2">gap: 20px;</td>
            </tr>
          </tbody>
        </table>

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

export default GridBasics;
