import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const SemanticTags = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300
      ${darkMode ? "bg-[#0f172a] text-gray-200" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300
        ${darkMode ? "bg-[#1e293b] border-[#38bdf8]" : "bg-white border-[#1a5276]"}`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🧩 HTML — Semantic Tags
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            Semantic HTML
          </strong>{" "}
          uses meaningful tags to describe the content they contain.
        </p>

        <p className="text-lg mb-4">
          Instead of only using{" "}
          <code
            className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
          >
            &lt;div&gt;
          </code>{" "}
          or{" "}
          <code
            className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
          >
            &lt;span&gt;
          </code>
          , HTML5 introduced more descriptive elements.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* What are Semantic Tags */}
        <h2
          className={`text-2xl font-semibold mb-3
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 What are Semantic Tags?
        </h2>

        <p className="text-lg mb-4">
          A <strong>semantic tag</strong> clearly describes its meaning to both
          browser and developer.
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          {[
            ["header", "represents top section"],
            ["nav", "navigation links"],
            ["main", "main page content"],
            ["article", "independent content"],
            ["section", "grouping related content"],
            ["aside", "sidebar content"],
            ["footer", "bottom section"],
          ].map(([tag, desc], idx) => (
            <li key={idx}>
              <strong>&lt;{tag}&gt;</strong> — {desc}.
            </li>
          ))}
        </ul>

        <hr className="border-gray-500 my-8" />

        {/* Example */}
        <h2
          className={`text-2xl font-semibold mb-3
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Example: Semantic Page Layout
        </h2>

        <p className="text-lg mb-4">Example of HTML using semantic tags:</p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<header>
  <h1>My Website</h1>
  <nav>
    <a href="#">Home</a> | <a href="#">About</a> | <a href="#">Contact</a>
  </nav>
</header>

<main>
  <article>
    <h2>HTML Semantic Tags</h2>
    <p>Semantic tags make code more meaningful.</p>
  </article>

  <aside>
    <h3>Related Topics</h3>
    <ul>
      <li>HTML Basics</li>
      <li>CSS Styling</li>
    </ul>
  </aside>
</main>

<footer>
  <p>© 2025 Bhupendra Singh</p>
</footer>`}
        </pre>

        <div
          className={`p-6 rounded-lg mb-8 border transition-all
          ${darkMode ? "bg-[#0f172a] border-[#38bdf8]" : "bg-[#eef5ff] border-[#1a5276]"}`}
        >
          <header className="bg-blue-400 text-white p-3 mb-3 rounded">
            Header
          </header>
          <main className="bg-green-400 text-white p-3 mb-3 rounded">
            Main Content
          </main>
          <aside className="bg-yellow-400 text-black p-3 mb-3 rounded">
            Sidebar (Aside)
          </aside>
          <footer className="bg-purple-500 text-white p-3 rounded">
            Footer
          </footer>
        </div>

        <p className="text-lg mb-8">
          Semantic tags improve <strong>accessibility</strong> &{" "}
          <strong>SEO</strong>.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* Non-Semantic vs Semantic */}
        <h2
          className={`text-2xl font-semibold mb-3
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Non-Semantic vs Semantic Tags
        </h2>

        <table
          className={`w-full border-collapse border text-center text-sm sm:text-base mb-8
          ${darkMode ? "border-gray-600 text-gray-200" : "border-gray-300"}`}
        >
          <thead
            className={`${
              darkMode ? "bg-[#38bdf8] text-black" : "bg-[#1a5276] text-white"
            }`}
          >
            <tr>
              <th className="border p-2">Type</th>
              <th className="border p-2">Example Tags</th>
              <th className="border p-2">Meaning</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2 font-semibold">Non-Semantic</td>
              <td className="border p-2">&lt;div&gt;, &lt;span&gt;</td>
              <td className="border p-2">No specific meaning</td>
            </tr>
            <tr>
              <td className="border p-2 font-semibold">Semantic</td>
              <td className="border p-2">
                &lt;header&gt;, &lt;footer&gt;, &lt;article&gt;, &lt;section&gt;
              </td>
              <td className="border p-2">Describes structure & purpose</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-500 my-8" />

        {/* Benefits */}
        <h2
          className={`text-2xl font-semibold mb-3
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🌟 Benefits of Semantic HTML
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Better readability.</li>
          <li>Improves SEO.</li>
          <li>Enhances accessibility.</li>
          <li>Easier collaboration.</li>
          <li>Modern browser compatibility.</li>
        </ul>

        <hr className="border-gray-500 my-8" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Semantic tags give meaning to content.</li>
          <li>They clarify HTML structure.</li>
          <li>They help browsers & search engines understand pages.</li>
        </ul>

        {/* Footer */}
        <footer className="text-center text-gray-400 text-sm mt-10">
          <p>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Author:
            </strong>{" "}
            Bhupendra Singh
            <br />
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

export default SemanticTags;
