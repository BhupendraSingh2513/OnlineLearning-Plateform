import React from "react";

const TextFormatting = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          ✍️ HTML — Text Formatting Notes
        </h1>

        <p className="text-lg mb-4">
          This note covers common HTML tags used to format text — what they do, when to use them, and short examples.
        </p>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">Basic Inline Formatting</h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">Bold</strong> — <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;b&gt;</code>
            : stylistic bold (use <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;strong&gt;</code> for <em>importance</em>).
          </li>
          <li>
            <strong className="text-blue-600">Italic</strong> — <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;i&gt;</code>
            : stylistic italic (use <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;em&gt;</code> for <em>emphasis</em>).
          </li>
          <li>
            <strong className="text-blue-600">Underline</strong> — <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;u&gt;</code>.
          </li>
          <li>
            <strong className="text-blue-600">Marked/Highlight</strong> — <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;mark&gt;</code>.
          </li>
          <li>
            <strong className="text-blue-600">Small</strong> — <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;small&gt;</code> (fine print).
          </li>
          <li>
            <strong className="text-blue-600">Deleted/Inserted</strong> — <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;del&gt;</code> / <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;ins&gt;</code>.
          </li>
          <li>
            <strong className="text-blue-600">Sub & Superscript</strong> — <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;sub&gt;</code> / <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;sup&gt;</code>.
          </li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<p>This is <b>bold</b>, <strong>important</strong>, <i>italic</i>, <em>emphasized</em>.</p>
<p>Price: $5<sup>99</sup> or H2O -> H<sub>2</sub>O</p>
<p><mark>Highlighted text</mark> and <small>small note</small>.</p>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">Block-level Formatting</h2>
        <p className="text-lg mb-4">
          Use block elements for larger text blocks and semantic structure.
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong className="text-blue-600">&lt;p&gt;</strong> — Paragraphs (basic text block).</li>
          <li><strong className="text-blue-600">&lt;h1&gt; ... &lt;h6&gt;</strong> — Headings (semantic importance & SEO).</li>
          <li><strong className="text-blue-600">&lt;pre&gt;</strong> — Preformatted text; preserves whitespace and uses monospace font.</li>
          <li><strong className="text-blue-600">&lt;code&gt;</strong> — Inline code snippet; often used inside <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;pre&gt;</code>.</li>
          <li><strong className="text-blue-600">&lt;blockquote&gt;</strong> — Quoted block (usually for long quotations).</li>
          <li><strong className="text-blue-600">&lt;address&gt;</strong> — Contact/author information (semantic).</li>
          <li><strong className="text-blue-600">&lt;br /&gt;</strong> — Line break (use sparingly).</li>
          <li><strong className="text-blue-600">&lt;hr /&gt;</strong> — Thematic break / horizontal rule.</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<h1>Main Title</h1>
<p>This is a paragraph with a <code>code()</code> example.</p>
<pre>
function greet() {
  console.log("Hello, world!");
}
</pre>
<blockquote cite="https://example.com">This is a quoted block — use for citations.</blockquote>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">When to use which tag?</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong className="text-blue-600">&lt;strong&gt;</strong> / <strong className="text-blue-600">&lt;em&gt;</strong> — prefer for semantic meaning (accessibility & SEO).</li>
          <li><strong className="text-blue-600">&lt;b&gt;</strong> / <strong className="text-blue-600">&lt;i&gt;</strong> — stylistic only (no semantic emphasis).</li>
          <li>Use <strong className="text-blue-600">&lt;code&gt;</strong> for inline code, and <strong className="text-blue-600">&lt;pre&gt;</strong> for multi-line code blocks. Consider adding language class for syntax highlighting (e.g., <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">class="language-js"</code>).</li>
          <li>Prefer semantic elements (<code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;address&gt;</code>, <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;blockquote&gt;</code>, headings) over generic <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;div&gt;</code> when possible.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">Accessibility & Best Practices</h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Use semantic tags to improve screen reader experience and SEO.</li>
          <li>Avoid using <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;b&gt;</code> / <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;i&gt;</code> for meaning — choose <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;strong&gt;</code> / <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;em&gt;</code> when emphasis or importance is intended.</li>
          <li>Keep code samples in <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;pre&gt;</code> and add <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">aria-label</code> or descriptive captions if needed.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">Quick Reference Table</h2>
        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Tag</th>
              <th className="border border-gray-300 p-2">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">&lt;strong&gt;</td>
              <td className="border p-2">Important text (semantic bold)</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;em&gt;</td>
              <td className="border p-2">Emphasized text (semantic italic)</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;code&gt; / &lt;pre&gt;</td>
              <td className="border p-2">Code samples & preformatted text</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;mark&gt;</td>
              <td className="border p-2">Highlight</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;blockquote&gt;</td>
              <td className="border p-2">Long quotes with citation</td>
            </tr>
          </tbody>
        </table>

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

export default TextFormatting;
