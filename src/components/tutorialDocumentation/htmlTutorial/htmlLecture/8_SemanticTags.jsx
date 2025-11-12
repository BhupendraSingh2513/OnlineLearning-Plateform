import React from "react";

const SemanticTags = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          🧩 HTML — Semantic Tags
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          <strong className="text-blue-600">Semantic HTML</strong> uses tags that
          have meaning and describe the purpose of the content they contain.
          These tags make your webpage more readable — for both{" "}
          <strong>developers</strong> and <strong>search engines (SEO)</strong>.
        </p>

        <p className="text-lg mb-4">
          Instead of using only <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;div&gt;</code> or{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">&lt;span&gt;</code> tags everywhere, HTML5 introduced new{" "}
          <strong>semantic elements</strong> to give structure and meaning to webpages.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* What are Semantic Tags */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What are Semantic Tags?
        </h2>
        <p className="text-lg mb-4">
          A <strong>semantic tag</strong> clearly describes its meaning to both
          the browser and the developer. For example:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>&lt;header&gt;</strong> — represents the top section of a page or article.
          </li>
          <li>
            <strong>&lt;nav&gt;</strong> — defines navigation links.
          </li>
          <li>
            <strong>&lt;main&gt;</strong> — the central content area of a page.
          </li>
          <li>
            <strong>&lt;article&gt;</strong> — independent, self-contained content (like a blog post).
          </li>
          <li>
            <strong>&lt;section&gt;</strong> — groups related content within a page.
          </li>
          <li>
            <strong>&lt;aside&gt;</strong> — side content (like ads or sidebars).
          </li>
          <li>
            <strong>&lt;footer&gt;</strong> — bottom section of a page or article.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Example */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Example: Semantic Page Layout
        </h2>
        <p className="text-lg mb-4">Here’s how a basic HTML page looks using semantic tags:</p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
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

        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg mb-8">
          <header className="bg-blue-300 text-white p-3 mb-3 rounded">Header</header>
          <main className="bg-green-300 text-white p-3 mb-3 rounded">
            Main Content (Article + Section)
          </main>
          <aside className="bg-yellow-300 text-black p-3 mb-3 rounded">Sidebar (Aside)</aside>
          <footer className="bg-purple-400 text-white p-3 rounded">Footer</footer>
        </div>

        <p className="text-lg mb-8">
          Using semantic tags improves both <strong>accessibility</strong> and{" "}
          <strong>SEO</strong> — because search engines understand your page’s structure better.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Non-semantic vs Semantic */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Non-Semantic vs Semantic Tags
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Type</th>
              <th className="border border-gray-300 p-2">Example Tags</th>
              <th className="border border-gray-300 p-2">Meaning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2 font-semibold">Non-Semantic</td>
              <td className="border p-2">&lt;div&gt;, &lt;span&gt;</td>
              <td className="border p-2">No clear meaning — used for styling/layout only.</td>
            </tr>
            <tr>
              <td className="border p-2 font-semibold">Semantic</td>
              <td className="border p-2">&lt;header&gt;, &lt;footer&gt;, &lt;article&gt;, &lt;section&gt;</td>
              <td className="border p-2">Conveys purpose and structure.</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Benefits Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🌟 Benefits of Semantic HTML
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>✅ Improves <strong>readability</strong> of code.</li>
          <li>✅ Helps with <strong>SEO</strong> (Search Engine Optimization).</li>
          <li>✅ Enhances <strong>accessibility</strong> for screen readers.</li>
          <li>✅ Makes <strong>maintenance</strong> and collaboration easier.</li>
          <li>✅ Better compatibility with modern browsers.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Semantic tags describe the purpose of content.</li>
          <li>They make HTML structure clear and meaningful.</li>
          <li>They help browsers, developers, and search engines understand your site.</li>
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

export default SemanticTags;
