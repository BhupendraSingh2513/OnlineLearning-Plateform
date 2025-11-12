import React from "react";

const BlockAndInline = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          🧱 HTML — Block & Inline Elements
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In HTML, every element is either a{" "}
          <strong className="text-blue-600">block-level</strong> element or an{" "}
          <strong className="text-blue-600">inline</strong> element. Understanding
          the difference helps you design layouts and structure content properly.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Block Elements Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Block-Level Elements
        </h2>
        <p className="text-lg mb-4">
          A <strong>block-level element</strong> always starts on a new line and
          takes up the full width available (from left to right).
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>They occupy the entire width of their parent container.</li>
          <li>They stack vertically — one on top of another.</li>
          <li>Examples include:{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              &lt;div&gt;
            </code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              &lt;p&gt;
            </code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              &lt;h1&gt; to &lt;h6&gt;
            </code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              &lt;ul&gt;
            </code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              &lt;section&gt;
            </code>
            .
          </li>
        </ul>

        <h3 className="text-xl font-semibold mb-3">🧩 Example:</h3>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<div>This is a block element (div)</div>
<p>This is a paragraph block</p>
<h2>This is a heading block</h2>`}
        </pre>

        <div className="bg-[#eef5ff] p-5 mb-6 rounded-lg border border-[#1a5276]">
          <div className="bg-blue-300 text-white p-3 mb-2">Block 1: DIV</div>
          <div className="bg-green-400 text-white p-3 mb-2">Block 2: P</div>
          <div className="bg-purple-400 text-white p-3">Block 3: H2</div>
        </div>

        <p className="text-lg mb-8">
          Each block-level element appears on its own line and spans the full width
          of the page.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Inline Elements Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Inline Elements
        </h2>
        <p className="text-lg mb-4">
          An <strong>inline element</strong> does not start on a new line and
          only takes up as much width as necessary.
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>They appear side by side within a block.</li>
          <li>They do not force line breaks.</li>
          <li>Examples include:{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              &lt;span&gt;
            </code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              &lt;a&gt;
            </code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              &lt;img&gt;
            </code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              &lt;strong&gt;
            </code>,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              &lt;em&gt;
            </code>.
          </li>
        </ul>

        <h3 className="text-xl font-semibold mb-3">🧩 Example:</h3>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<p>
  Inline elements like <a href="#">links</a>,
  <span>spans</span> and <strong>bold text</strong> stay in the same line.
</p>`}
        </pre>

        <div className="bg-[#eef5ff] p-5 mb-6 rounded-lg border border-[#1a5276]">
          <p>
            <a href="#" className="text-blue-600 underline">
              Inline Link
            </a>{" "}
            <span className="bg-yellow-300 px-2 rounded">Inline Span</span>{" "}
            <strong className="text-[#1a5276]">Inline Strong</strong>
          </p>
        </div>

        <p className="text-lg mb-8">
          Inline elements flow within text and do not break the layout.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Comparison Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📊 Comparison Table
        </h2>
        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Property</th>
              <th className="border border-gray-300 p-2">Block Element</th>
              <th className="border border-gray-300 p-2">Inline Element</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Starts on new line</td>
              <td className="border p-2">✅ Yes</td>
              <td className="border p-2">❌ No</td>
            </tr>
            <tr>
              <td className="border p-2">Takes full width</td>
              <td className="border p-2">✅ Yes</td>
              <td className="border p-2">❌ No (only as needed)</td>
            </tr>
            <tr>
              <td className="border p-2">Can contain other elements</td>
              <td className="border p-2">✅ Yes</td>
              <td className="border p-2">⚠️ Usually text or phrasing only</td>
            </tr>
            <tr>
              <td className="border p-2">Examples</td>
              <td className="border p-2">&lt;div&gt;, &lt;p&gt;, &lt;h1&gt;</td>
              <td className="border p-2">&lt;span&gt;, &lt;a&gt;, &lt;img&gt;</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Summary Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Block elements create large, structured sections of a webpage.</li>
          <li>Inline elements fit inside blocks and flow naturally with text.</li>
          <li>Combining both helps you build readable and flexible layouts.</li>
        </ul>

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

export default BlockAndInline;
