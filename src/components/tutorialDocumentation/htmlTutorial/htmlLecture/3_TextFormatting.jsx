import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const TextFormatting = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 
      ${darkMode ? "bg-[#0f172a] text-gray-200" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 transition-all duration-300 
        ${darkMode ? "bg-[#1e293b] border-[#38bdf8]" : "bg-white border-[#1a5276]"}`}
      >
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          ✍️ HTML — Text Formatting Notes
        </h1>

        <p className="text-lg mb-4">
          This note covers common HTML tags used to format text — what they do, when to use them, and short examples.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* Section: Inline Formatting */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          Basic Inline Formatting
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Bold
            </strong>{" "}
            —{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;b&gt;
            </code>
            : stylistic bold (use{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;strong&gt;
            </code>{" "}
            for <em>importance</em>).
          </li>

          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Italic
            </strong>{" "}
            —{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;i&gt;
            </code>
            : stylistic italic (use{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;em&gt;
            </code>{" "}
            for emphasis).
          </li>

          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>Underline</strong>{" "}
            —{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;u&gt;
            </code>
            .
          </li>

          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>Marked</strong>{" "}
            —{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;mark&gt;
            </code>
            .
          </li>

          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>Small</strong>{" "}
            —{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;small&gt;
            </code>
          </li>

          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>Deleted/Inserted</strong>{" "}
            —{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;del&gt;
            </code>{" "}
            /{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;ins&gt;
            </code>
            .
          </li>

          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>Sub / Superscript</strong>{" "}
            —{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;sub&gt;
            </code>{" "}
            /{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;sup&gt;
            </code>
            .
          </li>
        </ul>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<p>This is <b>bold</b>, <strong>important</strong>, <i>italic</i>, <em>emphasized</em>.</p>
<p>Price: $5<sup>99</sup> or H2O -> H<sub>2</sub>O</p>
<p><mark>Highlighted text</mark> and <small>small note</small>.</p>`}
        </pre>

        <hr className="border-gray-500 my-8" />

        {/* Block Level Formatting */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          Block-level Formatting
        </h2>

        <p className="text-lg mb-4">Use block elements for larger text blocks and semantic structure.</p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;p&gt;</strong> — Paragraphs.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;h1&gt; ... &lt;h6&gt;
            </strong>{" "}
            — Headings.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;pre&gt;</strong>
            — Preformatted text.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;code&gt;</strong>
            — Inline code snippet.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;blockquote&gt;</strong>
            — Quoted block.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;address&gt;</strong>
            — Author information.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;br /&gt;</strong>
            — Line break.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;hr /&gt;</strong>
            — Horizontal rule.
          </li>
        </ul>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<h1>Main Title</h1>
<p>This is a paragraph with a <code>code()</code> example.</p>
<pre>
function greet() {
  console.log("Hello, world!");
}
</pre>
<blockquote cite="https://example.com">This is a quoted block — use for citations.</blockquote>`}
        </pre>

        <hr className="border-gray-500 my-8" />

        {/* When to Use Which */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          When to use which tag?
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;strong&gt;</strong> /{" "}
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;em&gt;</strong> — semantic.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;b&gt;</strong> /{" "}
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;i&gt;</strong> — stylistic only.
          </li>
          <li>
            Use{" "}
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;code&gt;</strong> for inline code,{" "}
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>&lt;pre&gt;</strong> for multi-line.
          </li>
          <li>
            Prefer semantic elements like{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;address&gt;
            </code>{" "}
            or{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              &lt;blockquote&gt;
            </code>
          </li>
        </ul>

        <hr className="border-gray-500 my-8" />

        {/* Accessibility */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          Accessibility & Best Practices
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Use semantic tags for screen readers & SEO.</li>
          <li>
            Avoid using{" "}
            <code className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>
              &lt;b&gt;
            </code>{" "}
            for meaning — use {" "}
            <code className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>
              &lt;strong&gt;
            </code>
            .
          </li>
          <li>
            Keep code samples in{" "}
            <code className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}>
              &lt;pre&gt;
            </code>{" "}
            and add labels if needed.
          </li>
        </ul>

        <hr className="border-gray-500 my-8" />

        {/* Quick Reference Table */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          Quick Reference Table
        </h2>

        <table
          className={`w-full border-collapse border text-center text-sm sm:text-base mb-8 
          ${darkMode ? "border-gray-600 text-gray-200" : "border-gray-300"}`}
        >
          <thead
            className={`${darkMode ? "bg-[#38bdf8] text-black" : "bg-[#1a5276] text-white"}`}
          >
            <tr>
              <th className="border p-2">Tag</th>
              <th className="border p-2">Purpose</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">&lt;strong&gt;</td>
              <td className="border p-2">Important text</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;em&gt;</td>
              <td className="border p-2">Emphasized text</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;code&gt; / &lt;pre&gt;</td>
              <td className="border p-2">Code samples</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;mark&gt;</td>
              <td className="border p-2">Highlight</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;blockquote&gt;</td>
              <td className="border p-2">Long quotes</td>
            </tr>
          </tbody>
        </table>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-10">
          <p>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Author:
            </strong>{" "}
            Bhupendra Singh <br />
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Upload Date:
            </strong>{" "}
            November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default TextFormatting;
