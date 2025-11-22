import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const FlexboxNotes = () => {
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
          📦 Flexbox — Align, Justify & Center Elements
        </h1>

        <p className="text-lg mb-4">
          Flexbox (Flexible Box Layout) is a modern CSS layout system used to align items horizontally,
          vertically, or perfectly center them. It makes layout tasks much easier than older methods.
        </p>

        <div className="bg-blue-100 p-4 rounded-lg mb-6 text-[#0d47a1] font-semibold">
          Flexbox fixes alignment problems, spacing issues, centering difficulties, and unequal item sizing.
        </div>

        <hr className="border-gray-300 my-8" />

        {/* SECTION 1 */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">
          1️⃣ Activate Flexbox
        </h2>

        <p className="text-lg mb-4">To start using Flexbox, apply:</p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`container {
  display: flex;
}`}
        </pre>

        <div className="flex gap-4 bg-gray-100 p-4 rounded mb-10">
          <div className="bg-blue-300 p-4 rounded">Box 1</div>
          <div className="bg-blue-400 p-4 rounded">Box 2</div>
          <div className="bg-blue-500 p-4 rounded">Box 3</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* SECTION 2 */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">
          2️⃣ justify-content (Horizontal Alignment)
        </h2>

        <p className="text-lg mb-4">Controls how items align horizontally inside a flex container.</p>

        <ul className="list-disc ml-6 text-lg mb-6">
          <li><strong>flex-start</strong> — left side</li>
          <li><strong>center</strong> — center horizontally</li>
          <li><strong>flex-end</strong> — right side</li>
          <li><strong>space-between</strong> — even spacing between items</li>
          <li><strong>space-around</strong> — equal outer spacing</li>
          <li><strong>space-evenly</strong> — equal spacing everywhere</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-4 overflow-x-auto">
{`container {
  justify-content: center;
}`}
        </pre>

        <div className="flex justify-center gap-4 bg-gray-100 p-6 rounded mb-10">
          <div className="bg-green-300 p-4 rounded">1</div>
          <div className="bg-green-400 p-4 rounded">2</div>
          <div className="bg-green-500 p-4 rounded">3</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* SECTION 3 */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">
          3️⃣ align-items (Vertical Alignment)
        </h2>

        <p className="text-lg mb-4">
          Controls how items align vertically (cross-axis).
        </p>

        <ul className="list-disc ml-6 text-lg mb-6">
          <li><strong>flex-start</strong> — top</li>
          <li><strong>center</strong> — center vertically</li>
          <li><strong>flex-end</strong> — bottom</li>
          <li><strong>stretch</strong> — fills height</li>
          <li><strong>baseline</strong> — align text baselines</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-4 overflow-x-auto">
{`container {
  align-items: center;
}`}
        </pre>

        <div className="flex items-center gap-4 bg-gray-100 p-6 h-40 rounded mb-10">
          <div className="bg-red-300 p-4 h-10 rounded">A</div>
          <div className="bg-red-400 p-4 h-20 rounded">B</div>
          <div className="bg-red-500 p-4 h-16 rounded">C</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* SECTION 4 */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">
          4️⃣ Perfect Centering
        </h2>

        <p className="text-lg mb-4">Use BOTH properties:</p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-4 overflow-x-auto">
{`container {
  display: flex;
  justify-content: center;
  align-items: center;
}`}
        </pre>

        <div className="flex justify-center items-center bg-yellow-100 h-48 rounded mb-10">
          <div className="bg-yellow-400 p-6 rounded font-semibold">
            🎯 Perfectly Centered
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* SECTION 5 */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">
          5️⃣ flex-direction
        </h2>

        <p className="text-lg mb-4">Defines how items flow:</p>

        <ul className="list-disc ml-6 text-lg mb-6">
          <li><strong>row</strong> — left to right (default)</li>
          <li><strong>column</strong> — top to bottom</li>
          <li><strong>row-reverse</strong></li>
          <li><strong>column-reverse</strong></li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`container {
  flex-direction: column;
}`}
        </pre>

        <div className="flex flex-col gap-4 bg-gray-100 p-6 rounded mb-10 w-40">
          <div className="bg-purple-300 p-3 rounded">One</div>
          <div className="bg-purple-400 p-3 rounded">Two</div>
          <div className="bg-purple-500 p-3 rounded">Three</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* SECTION 6 */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">
          6️⃣ gap (Space between items)
        </h2>

        <p className="text-lg mb-4">
          Adds spacing between items without using margin.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`container {
  display: flex;
  gap: 20px;
}`}
        </pre>

        <div className="flex gap-6 bg-blue-50 p-6 rounded mb-10">
          <div className="bg-blue-300 p-4 rounded">Box</div>
          <div className="bg-blue-400 p-4 rounded">Box</div>
          <div className="bg-blue-500 p-4 rounded">Box</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* SUMMARY */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">📋 Summary Table</h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border p-2">Property</th>
              <th className="border p-2">Function</th>
              <th className="border p-2">Examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">justify-content</td>
              <td className="border p-2">Horizontal alignment</td>
              <td className="border p-2">center, space-between</td>
            </tr>
            <tr>
              <td className="border p-2">align-items</td>
              <td className="border p-2">Vertical alignment</td>
              <td className="border p-2">center, flex-start</td>
            </tr>
            <tr>
              <td className="border p-2">flex-direction</td>
              <td className="border p-2">Item direction</td>
              <td className="border p-2">row, column</td>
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

export default FlexboxNotes;
