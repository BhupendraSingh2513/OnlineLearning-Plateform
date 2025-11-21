import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const MetadataAndLinking = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-4 sm:px-8 transition-all duration-300 ${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-[#f5f7fa] text-[#222]"
      }`}
    >
      <div
        className={`w-full shadow-lg rounded-none p-8 sm:p-10 border-t-4 transition-all duration-300 ${
          darkMode ? "bg-gray-800 border-blue-400" : "bg-white border-[#1a5276]"
        }`}
      >
        {/* Title */}
        <h1
          className={`text-4xl font-bold text-center mb-8 ${
            darkMode ? "text-blue-300" : "text-[#1a5276]"
          }`}
        >
          🌐 HTML — Metadata & Linking
        </h1>

        {/* Intro */}
        <p className="text-lg mb-4">
          Every HTML document includes a{" "}
          <strong className={` ${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;head&gt;
          </strong>{" "}
          section that contains <strong>metadata</strong> — information about the
          page (not shown directly).
        </p>
        <p className="text-lg mb-6">
          Metadata improves <strong>SEO</strong>, helps with{" "}
          <strong>responsiveness</strong>, and lets browsers understand the page.
        </p>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* What is Metadata */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 What is Metadata?
        </h2>
        <p className="text-lg mb-4">
          <strong>Metadata</strong> provides extra information about the page,
          like title, author, charset and description. It lives inside the{" "}
          <strong>&lt;head&gt;</strong>.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto border transition-all ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-pink-300"
              : "bg-gray-100 border-gray-300 text-[#d63384]"
          }`}
        >{`<html>
  <head>
    <meta charset="UTF-8">
    <meta name="description" content="A beginner-friendly HTML tutorial.">
    <meta name="keywords" content="HTML, web, tutorial">
    <meta name="author" content="Bhupendra Singh">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HTML Metadata Example</title>
  </head>
  <body>
    <h1>Welcome to HTML!</h1>
  </body>
</html>`}</pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>charset</strong> — character encoding (usually UTF-8).
          </li>
          <li>
            <strong>description</strong> — page summary (used by search engines).
          </li>
          <li>
            <strong>keywords</strong> — indexing hints (less important nowadays).
          </li>
          <li>
            <strong>author</strong> — page creator.
          </li>
          <li>
            <strong>viewport</strong> — make the page responsive on mobile.
          </li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Meta Tag Table */}
        <h2
          className={`text-2xl font-semibold mb-4 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Common Meta Tags
        </h2>

        <table
          className={`w-full border-collapse border text-center text-sm sm:text-base mb-8 ${
            darkMode ? "border-gray-600 bg-gray-800 text-white" : "border-gray-300 bg-white"
          }`}
        >
          <thead className={`${darkMode ? "bg-blue-600" : "bg-[#1a5276]"} text-white`}>
            <tr>
              <th className="border border-gray-300 p-2">Meta Attribute</th>
              <th className="border border-gray-300 p-2">Purpose</th>
              <th className="border border-gray-300 p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">charset</td>
              <td className="border p-2">Defines character encoding</td>
              <td className="border p-2">&lt;meta charset="UTF-8"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">name="description"</td>
              <td className="border p-2">Describes the page for search results</td>
              <td className="border p-2">
                &lt;meta name="description" content="Learn HTML basics"&gt;
              </td>
            </tr>
            <tr>
              <td className="border p-2">name="viewport"</td>
              <td className="border p-2">Controls page scaling on devices</td>
              <td className="border p-2">
                &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
              </td>
            </tr>
            <tr>
              <td className="border p-2">name="author"</td>
              <td className="border p-2">Specifies the content author</td>
              <td className="border p-2">&lt;meta name="author" content="Bhupendra Singh"&gt;</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Linking Section */}
        <h2
          className={`text-2xl font-semibold mb-3 ${
            darkMode ? "text-blue-300" : "text-[#0d47a1]"
          }`}
        >
          🔹 Linking in HTML
        </h2>

        <p className="text-lg mb-4">
          Linking connects documents and external resources. Two main types:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong>Anchor Links (&lt;a&gt;)</strong> — navigate between pages.
          </li>
          <li>
            <strong>Link Element (&lt;link&gt;)</strong> — attach CSS, icons, fonts.
          </li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Anchor Links */}
        <h3 className={`text-xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔸 Anchor Tag — &lt;a&gt;
        </h3>

        <p className="text-lg mb-4">
          The <strong>&lt;a&gt;</strong> tag creates hyperlinks to other pages or sections.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto border ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-pink-300"
              : "bg-gray-100 border-gray-300 text-[#d63384]"
          }`}
        >
{`<!-- External link -->
<a href="https://www.google.com" target="_blank">Visit Google</a>

<!-- Internal link -->
<a href="about.html">About Us</a>

<!-- Anchor link to a section -->
<a href="#contact">Go to Contact Section</a>`}
        </pre>

        {/* Example */}
        <div
          className={`p-6 rounded-lg mb-8 text-center border transition-all ${
            darkMode ? "bg-gray-800 border-blue-400" : "bg-[#eef5ff] border-[#1a5276]"
          }`}
        >
          <p className="mb-3 font-semibold">Example Links:</p>
          <a
            href="https://www.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${darkMode ? "text-blue-300" : "text-blue-600"} underline mx-2 hover:opacity-90`}
          >
            Visit Google 🌍
          </a>
          <a
            href="#demo"
            className={`${darkMode ? "text-blue-300" : "text-blue-600"} underline mx-2 hover:opacity-90`}
          >
            Jump to Demo Section ⬇️
          </a>
        </div>

        <p className="text-lg mb-6">
          ✅ <strong>target="_blank"</strong> opens links in a new tab. Internal links keep navigation within the site.
        </p>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Link Element */}
        <h3 className={`text-xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔸 &lt;link&gt; Tag — Connecting External Resources
        </h3>

        <p className="text-lg mb-4">
          The <strong>&lt;link&gt;</strong> element connects external files (CSS, favicons, fonts) and belongs inside <strong>&lt;head&gt;</strong>.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto border ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-pink-300"
              : "bg-gray-100 border-gray-300 text-[#d63384]"
          }`}
        >
{`<!-- Link external CSS file -->
<link rel="stylesheet" href="style.css">

<!-- Add a website favicon -->
<link rel="icon" href="favicon.ico" type="image/x-icon">

<!-- Link Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Poppins&display=swap" rel="stylesheet">`}
        </pre>

        <p className="text-lg mb-6">
          ✅ Use <strong>rel</strong> to describe the linked resource — e.g., "stylesheet", "icon", "alternate".
        </p>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* SEO and Viewport */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          🔹 SEO and Responsive Design Tags
        </h2>

        <p className="text-lg mb-4">
          Meta tags are essential for mobile-friendliness and SEO.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto border ${
            darkMode
              ? "bg-gray-800 border-gray-700 text-pink-300"
              : "bg-gray-100 border-gray-300 text-[#d63384]"
          }`}
        >
{`<!-- Responsive web design -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<!-- SEO Optimization -->
<meta name="description" content="Learn HTML with Bhupendra Singh">
<meta name="keywords" content="HTML, Web Development, Tutorial">`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>viewport</strong> — mobile scaling & responsiveness.</li>
          <li><strong>description</strong> — shown in search results.</li>
          <li><strong>keywords</strong> — help search indexing.</li>
        </ul>

        <hr className="border-gray-300 dark:border-gray-600 my-8" />

        {/* Summary */}
        <h2 className={`text-2xl font-semibold mb-3 ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}>
          📋 Summary
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>The <strong>&lt;head&gt;</strong> stores metadata for browsers & search engines.</li>
          <li>Meta tags define encoding, description, author, and responsiveness.</li>
          <li>The <strong>&lt;link&gt;</strong> tag connects external styles and resources.</li>
          <li>The <strong>&lt;a&gt;</strong> tag creates clickable hyperlinks.</li>
          <li>Metadata improves SEO and cross-device UX.</li>
        </ul>

        {/* Footer */}
        <footer className={`text-center text-sm mt-10 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
          <p>
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Author:</strong> Bhupendra Singh
            <br />
            <strong className={darkMode ? "text-blue-300" : "text-blue-600"}>Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default MetadataAndLinking;
