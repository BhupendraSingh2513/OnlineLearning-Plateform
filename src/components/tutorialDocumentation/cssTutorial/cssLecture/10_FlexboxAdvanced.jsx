import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const FlexboxAdvanced = () => {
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
          📦 Flexbox Advanced — flex-wrap, gap, align-self
        </h1>

        <p className="text-lg mb-4">
          These advanced Flexbox properties help control spacing, wrapping, and individual item alignment.
          Understanding these gives you FULL control over layout.
        </p>

        <div className="bg-blue-100 text-[#0d47a1] p-4 rounded-lg mb-6 font-semibold">
          Learn how to wrap items, add spacing, and override alignment for single items.
        </div>

        <hr className="border-gray-300 my-8" />

        {/* ============================= FLEX WRAP ============================= */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">1️⃣ flex-wrap</h2>

        <p className="text-lg mb-4">
          By default, Flexbox keeps all items in one line (no wrap).  
          <strong>flex-wrap</strong> allows items to move to a new line when there's not enough space.
        </p>

        <ul className="list-disc ml-6 mb-4 text-lg">
          <li><strong>nowrap</strong> — default, items stay in one line</li>
          <li><strong>wrap</strong> — items wrap to next line</li>
          <li><strong>wrap-reverse</strong> — wrap upward</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`container {
  display: flex;
  flex-wrap: wrap;
}`}
        </pre>

        {/* DEMO */}
        <div className="flex flex-wrap gap-4 bg-gray-100 p-4 rounded mb-10">
          <div className="bg-blue-300 w-32 p-4 rounded">Box 1</div>
          <div className="bg-blue-400 w-32 p-4 rounded">Box 2</div>
          <div className="bg-blue-500 w-32 p-4 rounded">Box 3</div>
          <div className="bg-blue-600 w-32 p-4 rounded">Box 4</div>
          <div className="bg-blue-700 w-32 p-4 rounded">Box 5</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* ============================= GAP ============================= */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">2️⃣ gap (Space Between Items)</h2>

        <p className="text-lg mb-4">
          <strong>gap</strong> sets the spacing between items inside a Flexbox container.
          It replaces the need for margin hacks.
        </p>

        <ul className="list-disc ml-6 text-lg mb-6">
          <li><strong>gap</strong> — both directions</li>
          <li><strong>row-gap</strong> — vertical gap</li>
          <li><strong>column-gap</strong> — horizontal gap</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`container {
  display: flex;
  gap: 20px;
}`}
        </pre>

        {/* DEMO */}
        <div className="flex gap-6 bg-green-50 p-6 rounded mb-10">
          <div className="bg-green-300 p-4 rounded">A</div>
          <div className="bg-green-400 p-4 rounded">B</div>
          <div className="bg-green-500 p-4 rounded">C</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* ============================= ALIGN-SELF ============================= */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">3️⃣ align-self (Align Individual Item)</h2>

        <p className="text-lg mb-4">
          <strong>align-self</strong> overrides <strong>align-items</strong> for a single item.
        </p>

        <p className="text-lg mb-4">Used to make ONE item behave differently.</p>

        <ul className="list-disc ml-6 text-lg mb-6">
          <li><strong>flex-start</strong> — top</li>
          <li><strong>center</strong> — center</li>
          <li><strong>flex-end</strong> — bottom</li>
          <li><strong>stretch</strong> — fills height</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`.item {
  align-self: flex-end;
}`}
        </pre>

        {/* DEMO */}
        <div className="flex items-start gap-4 bg-red-50 p-6 h-40 rounded mb-10">
          <div className="bg-red-300 p-4 h-10 rounded">1</div>
          <div className="bg-red-400 p-4 h-10 rounded self-end">2 (self-end)</div>
          <div className="bg-red-500 p-4 h-10 rounded">3</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* SUMMARY TABLE */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">📋 Summary Table</h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border p-2">Property</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">flex-wrap</td>
              <td className="border p-2">Move items to new line</td>
              <td className="border p-2">flex-wrap: wrap;</td>
            </tr>
            <tr>
              <td className="border p-2">gap</td>
              <td className="border p-2">Space between items</td>
              <td className="border p-2">gap: 20px;</td>
            </tr>
            <tr>
              <td className="border p-2">align-self</td>
              <td className="border p-2">Align single item</td>
              <td className="border p-2">align-self: flex-end;</td>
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

export default FlexboxAdvanced;
