import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const GridAdvanced = () => {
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
          🧩 CSS Grid Advanced — Grid Areas, fr Units & repeat()
        </h1>

        <p className="text-lg mb-4">
          Advanced Grid gives full control over complex layouts like dashboards, multi-section pages,
          and responsive web apps.  
          These concepts help you design layouts **faster and cleaner** than Flexbox alone.
        </p>

        <div className="bg-blue-100 text-[#0d47a1] p-4 rounded-lg mb-6 font-semibold">
          In this chapter you will learn:  
          ✔ Grid Areas  
          ✔ Flexible <strong>fr</strong> units  
          ✔ The <strong>repeat()</strong> function for large grids
        </div>

        <hr className="border-gray-300 my-8" />

        {/* ============================= FR UNITS ============================= */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">1️⃣ fr Units — Flexible Columns</h2>

        <p className="text-lg mb-4">
          <strong>fr</strong> means “fraction of available space.”  
          It automatically divides space among columns.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-4 overflow-x-auto">
{`container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
}`}
        </pre>

        <div className="grid grid-cols-[1fr_2fr_1fr] gap-4 bg-gray-100 p-4 rounded mb-10">
          <div className="bg-blue-300 p-4 text-center rounded">1fr</div>
          <div className="bg-blue-400 p-4 text-center rounded">2fr</div>
          <div className="bg-blue-500 p-4 text-center rounded">1fr</div>
        </div>

        <p className="text-lg mb-6">
          ✔ Great for responsive layouts  
          ✔ Automatically adjusts widths  
        </p>

        <hr className="border-gray-300 my-8" />

        {/* ============================= REPEAT FUNCTION ============================= */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">2️⃣ repeat() — Fast Column Creation</h2>

        <p className="text-lg mb-4">
          <strong>repeat()</strong> helps when you want many identical columns without writing them manually.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-4 overflow-x-auto">
{`container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}`}
        </pre>

        <div className="grid grid-cols-4 gap-4 bg-gray-100 p-4 rounded mb-10">
          <div className="bg-green-300 p-4 rounded text-center">1</div>
          <div className="bg-green-400 p-4 rounded text-center">2</div>
          <div className="bg-green-500 p-4 rounded text-center">3</div>
          <div className="bg-green-600 p-4 rounded text-center">4</div>
        </div>

        <h3 className="text-xl font-semibold mb-2">🔹 Example: repeat with pixel width</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`grid-template-columns: repeat(3, 150px);`}
        </pre>

        <div className="grid grid-cols-[150px_150px_150px] gap-4 bg-gray-100 p-4 rounded mb-10">
          <div className="bg-purple-300 p-4 rounded text-center">150px</div>
          <div className="bg-purple-400 p-4 rounded text-center">150px</div>
          <div className="bg-purple-500 p-4 rounded text-center">150px</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* ============================= GRID AREAS ============================= */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">3️⃣ Grid Areas — Naming Layout Sections</h2>

        <p className="text-lg mb-4">
          Grid areas let you name parts of your layout like <strong>header, sidebar, main, footer</strong>
          and arrange them easily.
        </p>

        <h3 className="text-xl font-semibold mb-2">Syntax:</h3>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded mb-6 overflow-x-auto">
{`container {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }
`}
        </pre>

        {/* DEMO GRID AREAS */}
        <div
          className="grid gap-4 bg-gray-100 p-4 rounded mb-10"
          style={{
            gridTemplateAreas: `
              "header header"
              "sidebar main"
              "footer footer"
            `,
            gridTemplateColumns: "200px 1fr"
          }}
        >
          <div className="bg-red-300 p-4 rounded text-center font-semibold" style={{ gridArea: "header" }}>
            HEADER
          </div>

          <div className="bg-red-400 p-4 rounded text-center font-semibold" style={{ gridArea: "sidebar" }}>
            SIDEBAR
          </div>

          <div className="bg-red-500 p-4 rounded text-center font-semibold" style={{ gridArea: "main" }}>
            MAIN CONTENT
          </div>

          <div className="bg-red-600 p-4 rounded text-center font-semibold" style={{ gridArea: "footer" }}>
            FOOTER
          </div>
        </div>

        <p className="text-lg mb-6">
          ✔ This makes layout extremely easy  
          ✔ Perfect for full-page layouts  
          ✔ Better than Flexbox for structured multi-section designs
        </p>

        <hr className="border-gray-300 my-8" />

        {/* ============================= SUMMARY TABLE ============================= */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">📋 Summary Table</h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border p-2">Concept</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">fr units</td>
              <td className="border p-2">Flexible space distribution</td>
              <td className="border p-2">1fr 2fr 1fr</td>
            </tr>
            <tr>
              <td className="border p-2">repeat()</td>
              <td className="border p-2">Generate many columns quickly</td>
              <td className="border p-2">repeat(4, 1fr)</td>
            </tr>
            <tr>
              <td className="border p-2">grid areas</td>
              <td className="border p-2">Name sections of layout</td>
              <td className="border p-2">"header header"</td>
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

export default GridAdvanced;
