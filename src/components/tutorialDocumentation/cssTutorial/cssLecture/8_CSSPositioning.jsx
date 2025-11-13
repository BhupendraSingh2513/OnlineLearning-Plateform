import React from "react";

const CSSPositioningDetailed = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-8">
          📌 CSS Positioning (Detailed) — relative, absolute, fixed & sticky
        </h1>

        <p className="text-lg mb-4">
          Positioning controls exactly where an element appears on the webpage.  
          You can move elements using: <strong>top, right, bottom, left, z-index</strong>.  
          Each position type behaves differently.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* static */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-3">1️⃣ position: static (Default)</h2>

        <p className="text-lg mb-4">
          This is the default value for all elements.  
          Elements follow **normal document flow**.
        </p>

        <p className="bg-yellow-100 p-4 rounded-lg mb-4">
          ⚠️ <strong>top, left, right, bottom do NOT work</strong> with static.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`div {
  position: static;
}`}
        </pre>

        <div className="bg-gray-200 p-4 rounded-lg mb-10">
          <div className="bg-blue-300 p-4 mb-2">Static Box 1</div>
          <div className="bg-blue-400 p-4">Static Box 2</div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* relative */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-3">2️⃣ position: relative</h2>

        <p className="text-lg mb-4">
          Relative elements stay in NORMAL flow, but you can move them **without affecting other elements**.
        </p>

        <p className="bg-blue-100 p-4 rounded-lg mb-4">
          ✔ Moves relative to its original position  
          ✔ Leaves its original space reserved
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`div {
  position: relative;
  top: 20px;    /* moves down */
  left: 40px;   /* moves right */
}`}
        </pre>

        <div className="relative bg-blue-200 p-4 w-64 mb-10 left-6 top-4 rounded shadow">
          I am moved using <strong>relative</strong> (top + left)
        </div>

        <hr className="border-gray-300 my-8" />

        {/* absolute */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-3">3️⃣ position: absolute</h2>

        <p className="text-lg mb-4">
          Absolute elements are **removed from normal flow**.
        </p>

        <ul className="list-disc ml-6 mb-4 text-lg">
          <li>Placed relative to the **nearest positioned ancestor**</li>
          <li>If no parent has positioning → it positions to the **viewport**</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`.parent {
  position: relative;
  width: 300px;
  height: 200px;
  background: lightgreen;
}

.child {
  position: absolute;
  top: 20px;
  right: 20px;
  background: green;
  padding: 10px;
}`}
        </pre>

        <div className="bg-green-100 relative p-6 rounded-lg mb-10 h-48 border border-green-400">
          <p className="mb-2 font-semibold">Parent (relative)</p>
          <div className="bg-green-400 p-4 absolute top-4 right-4 rounded-md text-white font-semibold">
            Absolute Child
          </div>
        </div>

        <p className="text-yellow-800 bg-yellow-100 p-4 rounded-lg mb-8">
          ⚠️ Important: A child with <strong>absolute</strong> must have a parent with  
          <strong>position: relative</strong> for proper alignment.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* fixed */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-3">4️⃣ position: fixed</h2>

        <p className="text-lg mb-4">
          An element with <strong>position: fixed</strong> stays at the same place even during scrolling.
        </p>

        <ul className="list-disc ml-6 mb-4 text-lg">
          <li>Always positioned relative to the <strong>viewport</strong></li>
          <li>Does NOT move when you scroll</li>
          <li>Used for navbars, chat buttons, floating ads</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`div {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #1a5276;
  color: white;
}`}
        </pre>

        <div className="p-3 bg-[#1a5276] text-white rounded fixed bottom-10 right-6 shadow-lg">
          I stay fixed while scrolling 👋
        </div>

        <div className="h-60"></div>
        <div className="h-60"></div>
        <div className="h-60"></div>

        <hr className="border-gray-300 my-8" />

        {/* sticky */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-3">5️⃣ position: sticky</h2>

        <p className="text-lg mb-4">
          A <strong>sticky</strong> element sticks to the viewport *after* crossing a certain point.
        </p>

        <p className="bg-yellow-100 p-4 rounded-lg mb-4">
          Works like <strong>relative</strong> → until you scroll  
          then works like <strong>fixed</strong>.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`div {
  position: sticky;
  top: 0;
  background: yellow;
}`}
        </pre>

        <div className="sticky top-0 bg-yellow-300 p-4 font-semibold text-center rounded shadow mb-10">
          Sticky Header — scroll to see effect
        </div>

        <div className="h-72 bg-gray-100 p-4 rounded-lg mb-10">
          <p>Scroll to activate sticky...</p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Z-index */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-3">🎯 Bonus: z-index (Layer Order)</h2>

        <p className="text-lg mb-4">
          Determines which element appears **on top** when they overlap.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`.box1 {
  position: absolute;
  z-index: 5;
}
.box2 {
  position: absolute;
  z-index: 10;  /* appears above box1 */
}`}
        </pre>

        <div className="relative h-40 mb-10">
          <div className="absolute bg-red-300 p-6 w-40 text-center rounded z-10 left-10 top-10">
            z-index 10
          </div>
          <div className="absolute bg-blue-300 p-6 w-40 text-center rounded z-0 left-20 top-20">
            z-index 0
          </div>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Comparison Table */}
        <h2 className="text-2xl font-bold text-[#0d47a1] mb-4">📋 Final Comparison Table</h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-10">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border p-2">Position Type</th>
              <th className="border p-2">Moves with top/left?</th>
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
              <td className="border p-2">✅</td>
              <td className="border p-2">✅</td>
              <td className="border p-2">Itself</td>
            </tr>
            <tr>
              <td className="border p-2">absolute</td>
              <td className="border p-2">✅</td>
              <td className="border p-2">❌</td>
              <td className="border p-2">Positioned parent</td>
            </tr>
            <tr>
              <td className="border p-2">fixed</td>
              <td className="border p-2">✅</td>
              <td className="border p-2">❌</td>
              <td className="border p-2">Viewport</td>
            </tr>
            <tr>
              <td className="border p-2">sticky</td>
              <td className="border p-2">After scroll</td>
              <td className="border p-2">Partial</td>
              <td className="border p-2">Viewport (after threshold)</td>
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

export default CSSPositioningDetailed;
