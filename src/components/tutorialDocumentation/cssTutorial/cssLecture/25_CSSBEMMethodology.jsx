import React from "react";

const CSSBEMMethodology = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* TITLE */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🧱 CSS Architecture — BEM Methodology
        </h1>

        <p className="text-lg mb-4">
          <strong className="text-blue-600">BEM (Block Element Modifier)</strong> is a CSS naming convention used to build
          maintainable, scalable, and reusable code.  
          It helps structure your CSS in a logical and predictable way.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* WHAT IS BEM */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What is BEM?
        </h2>

        <p className="text-lg mb-4">
          BEM is a methodology created by Yandex to make CSS easier to manage in large projects.  
          It divides UI into three parts:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>Block →</strong> Independent, reusable component</li>
          <li><strong>Element →</strong> Part of a block</li>
          <li><strong>Modifier →</strong> Style variation of a block or element</li>
        </ul>

        <div className="p-5 bg-yellow-100 border-l-4 border-yellow-500 mb-6 rounded">
          <p className="text-lg text-yellow-800">
            BEM naming pattern: <strong>block__element--modifier</strong>
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* NAMING STRUCTURE */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 BEM Naming Rules
        </h2>

        <div className="mb-4">
          <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg overflow-x-auto">
{`/* Structure */
.block { }
.block__element { }
.block--modifier { }
.block__element--modifier { }`}
          </pre>
        </div>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Use <strong>two underscores</strong> (__) for elements</li>
          <li>Use <strong>two hyphens</strong> (--) for modifiers</li>
          <li>Names should be <strong>lowercase</strong> with hyphens</li>
          <li>Each block is independent</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* EXAMPLES */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Example: Card Component in BEM
        </h2>

        {/* BEM Visual Example */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-inner mb-8">
          <div className="border border-gray-300 p-4 rounded-lg max-w-sm mx-auto">
            <div className="font-bold text-xl mb-2 text-[#1a5276]">
              card__title
            </div>
            <p className="text-gray-700 mb-3">This is the card__description element.</p>
            <button className="bg-[#1a5276] text-white px-4 py-2 rounded">
              card__button
            </button>
          </div>
        </div>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-8 overflow-x-auto">
{`<!-- HTML -->
<div class="card">
  <h2 class="card__title">Card Title</h2>
  <p class="card__description">This is card text...</p>
  <button class="card__button">Read More</button>
</div>

/* CSS */
.card { padding: 20px; background: white; }
.card__title { font-size: 24px; }
.card__description { color: gray; }
.card__button { padding: 10px 20px; background: blue; }`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* MODIFIERS */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Modifiers — Visual Variations
        </h2>

        <p className="text-lg mb-4">
          Modifiers create variations of blocks or elements (like colors, size, state).
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`/* Block Modifier */
.card--dark { background: #1a5276; color: white; }

/* Element Modifier */
.card__button--large { padding: 16px 32px; font-size: 18px; }`}
        </pre>

        <div className="flex flex-col sm:flex-row gap-6 mb-10">
          <div className="card bg-[#1a5276] text-white p-6 rounded-lg flex-1">
            <h3 className="font-bold text-xl mb-2">card--dark</h3>
            <button className="bg-white text-[#1a5276] px-4 py-2 rounded">
              card__button
            </button>
          </div>

          <div className="card bg-white text-gray-800 p-6 rounded-lg flex-1 border">
            <h3 className="font-bold text-xl mb-2">card__button--large</h3>
            <button className="bg-[#1a5276] text-white px-6 py-3 rounded">
              Large Button
            </button>
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* BEM VS NORMAL CSS */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 BEM vs Traditional CSS
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-10">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border p-2">Traditional CSS</th>
              <th className="border p-2">BEM</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Hard to maintain</td>
              <td className="border p-2">Predictable structure</td>
            </tr>
            <tr>
              <td className="border p-2">Class naming confusion</td>
              <td className="border p-2">Clear block/element roles</td>
            </tr>
            <tr>
              <td className="border p-2">Nesting issues</td>
              <td className="border p-2">Flat, readable CSS</td>
            </tr>
            <tr>
              <td className="border p-2">Difficult scaling</td>
              <td className="border p-2">Highly scalable</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* SUMMARY */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          📋 Summary — BEM Architecture
        </h2>

        <ul className="list-disc list-inside ml-4 mb-8 text-lg">
          <li><strong>Block:</strong> Independent reusable component</li>
          <li><strong>Element:</strong> Part of a block</li>
          <li><strong>Modifier:</strong> Variant or state of block/element</li>
          <li><strong>Pattern:</strong> block__element--modifier</li>
          <li>Improves structure, readability, and scalability of CSS</li>
        </ul>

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

export default CSSBEMMethodology;
