import React from "react";

const CSSSpecificityAndInheritance = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ⚖️ CSS Specificity & Inheritance — Rule Conflicts, Order & !important
        </h1>

        <p className="text-lg mb-4">
          When multiple CSS rules target the same element, the browser must decide **which rule to apply**.  
          This decision is based on **specificity, inheritance, and source order**.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Specificity Introduction */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What is CSS Specificity?
        </h2>
        <p className="text-lg mb-4">
          <strong>Specificity</strong> determines which CSS rule has more “weight” or priority when there are conflicts.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`/* Example */
p {
  color: blue;
}
.highlight {
  color: green;
}
#special {
  color: red;
}`}
        </pre>

        <div className="bg-gray-100 p-4 rounded-lg mb-6">
          <p className="text-lg">
            Here, all three rules target the same paragraph:
          </p>
          <ul className="list-disc list-inside ml-4 text-lg">
            <li><code>p</code> selector → specificity = 1 (lowest)</li>
            <li><code>.highlight</code> selector → specificity = 10 (class)</li>
            <li><code>#special</code> selector → specificity = 100 (ID, highest)</li>
          </ul>
          <p className="text-[#1a5276] font-semibold mt-2">
            ✅ Final applied color = <strong>red</strong> (from <code>#special</code>).
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Specificity Hierarchy */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Specificity Hierarchy (from low → high)
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-6">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Selector Type</th>
              <th className="border border-gray-300 p-2">Example</th>
              <th className="border border-gray-300 p-2">Specificity Score</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Universal</td>
              <td className="border p-2">*</td>
              <td className="border p-2">0</td>
            </tr>
            <tr>
              <td className="border p-2">Element / Pseudo-element</td>
              <td className="border p-2">p, h1, ::before</td>
              <td className="border p-2">1</td>
            </tr>
            <tr>
              <td className="border p-2">Class / Attribute / Pseudo-class</td>
              <td className="border p-2">.box, [type="text"], :hover</td>
              <td className="border p-2">10</td>
            </tr>
            <tr>
              <td className="border p-2">ID</td>
              <td className="border p-2">#header</td>
              <td className="border p-2">100</td>
            </tr>
            <tr>
              <td className="border p-2">Inline Style</td>
              <td className="border p-2">&lt;p style="color:red"&gt;</td>
              <td className="border p-2">1000</td>
            </tr>
            <tr>
              <td className="border p-2">!important</td>
              <td className="border p-2">color: red !important;</td>
              <td className="border p-2">Overrides all (manual priority)</td>
            </tr>
          </tbody>
        </table>

        <div className="bg-blue-50 text-blue-700 text-lg p-4 rounded-lg mb-6">
          💡 Tip: Higher specificity overrides lower ones, regardless of order — unless `!important` is used.
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Inheritance Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 CSS Inheritance
        </h2>
        <p className="text-lg mb-4">
          Some CSS properties are automatically **inherited** by child elements from their parents — such as text color and font-family.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`body {
  color: darkblue;
  font-family: 'Poppins', sans-serif;
}

p {
  font-size: 18px;
}`}
        </pre>

        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <p className="text-blue-700 text-lg mb-2 font-semibold">
            Example Output:
          </p>
          <div className="p-4 border-l-4 border-blue-400">
            <p className="text-[18px] font-[Poppins] text-[#1a5276]">
              This paragraph inherits <strong>font-family</strong> and <strong>color</strong> from the body.
            </p>
          </div>
        </div>

        <p className="text-lg mb-4">
          However, properties like <strong>margin</strong>, <strong>border</strong>, and <strong>padding</strong> are **not inherited** by default.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Source Order */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Source Order (Last Rule Wins)
        </h2>
        <p className="text-lg mb-4">
          When two selectors have the **same specificity**, the one that appears **last in the CSS file** will be applied.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`p {
  color: green;
}
p {
  color: red;
}`}
        </pre>

        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <p className="text-red-600 text-lg">
            ✅ Final color = red (because it was written last)
          </p>
        </div>

        <hr className="border-gray-300 my-8" />

        {/* !important Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 The <code className="text-[#d63384] font-semibold">!important</code> Keyword
        </h2>
        <p className="text-lg mb-4">
          The <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">!important</code> keyword forces a style to take the highest priority — overriding all other rules, even inline ones.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`p {
  color: blue !important;
}
#special {
  color: red;
}`}
        </pre>

        <div className="bg-blue-100 border border-blue-400 p-4 rounded-lg mb-6">
          <p className="text-blue-700 font-semibold">
            ✅ Final color = blue (because of <code>!important</code>)
          </p>
        </div>

        <div className="bg-yellow-100 text-yellow-800 text-lg p-4 rounded-lg mb-6">
          ⚠️ Use <code>!important</code> sparingly — it breaks normal cascading logic and can make debugging difficult.
        </div>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary — Specificity & Inheritance
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Concept</th>
              <th className="border border-gray-300 p-2">Explanation</th>
              <th className="border border-gray-300 p-2">Priority</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Element Selector</td>
              <td className="border p-2">Targets HTML tags</td>
              <td className="border p-2">Low</td>
            </tr>
            <tr>
              <td className="border p-2">Class Selector</td>
              <td className="border p-2">Targets elements with class</td>
              <td className="border p-2">Medium</td>
            </tr>
            <tr>
              <td className="border p-2">ID Selector</td>
              <td className="border p-2">Targets unique elements</td>
              <td className="border p-2">High</td>
            </tr>
            <tr>
              <td className="border p-2">Inline Style</td>
              <td className="border p-2">Added directly to the element</td>
              <td className="border p-2">Higher</td>
            </tr>
            <tr>
              <td className="border p-2">!important</td>
              <td className="border p-2">Overrides all other rules</td>
              <td className="border p-2">Highest</td>
            </tr>
          </tbody>
        </table>

        <div className="bg-gray-100 text-gray-800 p-4 rounded-lg">
          💡 **Final Rule Order:**
          <p className="mt-2 font-semibold">
            <code>!important</code> → Inline Styles → ID → Class → Element → Inherited
          </p>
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

export default CSSSpecificityAndInheritance;
