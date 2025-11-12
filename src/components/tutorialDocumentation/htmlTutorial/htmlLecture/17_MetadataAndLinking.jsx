import React from "react";

const MetadataAndLinking = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          🌐 HTML — Metadata & Linking
        </h1>

        {/* Intro */}
        <p className="text-lg mb-4">
          Every HTML document includes a <strong className="text-blue-600">&lt;head&gt;</strong> section that contains **metadata** — information *about the page*, not shown directly on it.
        </p>
        <p className="text-lg mb-6">
          Metadata improves **SEO (Search Engine Optimization)**, helps with **page responsiveness**, and allows browsers to understand the webpage content.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* What is Metadata */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 What is Metadata?
        </h2>
        <p className="text-lg mb-4">
          <strong>Metadata</strong> gives additional information about the web page, such as the title, author, character encoding, and description.
          It is placed inside the <strong>&lt;head&gt;</strong> tag of an HTML document.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<html>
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
</html>`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>charset</strong> — defines character encoding (usually UTF-8).</li>
          <li><strong>description</strong> — summary of your webpage (used by search engines).</li>
          <li><strong>keywords</strong> — helps search engines index your page (less used today).</li>
          <li><strong>author</strong> — specifies the page’s creator.</li>
          <li><strong>viewport</strong> — makes your page responsive on mobile devices.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Meta Tag Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-4">
          🔹 Common Meta Tags
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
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
              <td className="border p-2">&lt;meta name="description" content="Learn HTML basics"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">name="viewport"</td>
              <td className="border p-2">Controls page scaling on devices</td>
              <td className="border p-2">&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">name="author"</td>
              <td className="border p-2">Specifies the content author</td>
              <td className="border p-2">&lt;meta name="author" content="Bhupendra Singh"&gt;</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Linking Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 Linking in HTML
        </h2>

        <p className="text-lg mb-4">
          Linking is how you **connect documents or resources** in HTML.
          There are two main types:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>Anchor Links (&lt;a&gt;):</strong> Used to navigate between web pages.</li>
          <li><strong>Link Element (&lt;link&gt;):</strong> Used to connect external files like CSS, icons, or fonts.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Anchor Links */}
        <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">
          🔸 Anchor Tag — &lt;a&gt;
        </h3>

        <p className="text-lg mb-4">
          The <strong>&lt;a&gt;</strong> (anchor) tag creates **hyperlinks** to navigate within or outside a website.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<!-- External link -->
<a href="https://www.google.com" target="_blank">Visit Google</a>

<!-- Internal link -->
<a href="about.html">About Us</a>

<!-- Anchor link to a section -->
<a href="#contact">Go to Contact Section</a>`}
        </pre>

        {/* Example */}
        <div className="bg-[#eef5ff] border border-[#1a5276] p-6 rounded-lg text-center mb-8">
          <p className="mb-3 font-semibold">Example Links:</p>
          <a
            href="https://www.google.com"
            target="_blank"
            className="text-blue-600 underline mx-2 hover:text-blue-800"
          >
            Visit Google 🌍
          </a>
          <a href="#demo" className="text-blue-600 underline mx-2 hover:text-blue-800">
            Jump to Demo Section ⬇️
          </a>
        </div>

        <p className="text-lg mb-6">
          ✅ The <strong>target="_blank"</strong> attribute opens links in a new tab.  
          Internal links (like “about.html”) keep navigation inside the same website.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Link Element */}
        <h3 className="text-xl font-semibold text-[#0d47a1] mb-3">
          🔸 &lt;link&gt; Tag — Connecting External Resources
        </h3>

        <p className="text-lg mb-4">
          The <strong>&lt;link&gt;</strong> element connects external files like CSS stylesheets or favicons to your webpage.
          It must be placed **inside the &lt;head&gt;** tag.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<!-- Link external CSS file -->
<link rel="stylesheet" href="style.css">

<!-- Add a website favicon -->
<link rel="icon" href="favicon.ico" type="image/x-icon">

<!-- Link Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Poppins&display=swap" rel="stylesheet">`}
        </pre>

        <p className="text-lg mb-6">
          ✅ Use <strong>rel</strong> (relationship) to describe what the linked file is — like “stylesheet”, “icon”, or “alternate”.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* SEO and Viewport */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🔹 SEO and Responsive Design Tags
        </h2>

        <p className="text-lg mb-4">
          Meta tags are essential for making your website mobile-friendly and SEO-optimized.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<!-- Responsive web design -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<!-- SEO Optimization -->
<meta name="description" content="Learn HTML with Bhupendra Singh">
<meta name="keywords" content="HTML, Web Development, Tutorial">`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>viewport</strong> ensures mobile scaling and responsiveness.</li>
          <li><strong>description</strong> appears in search engine results.</li>
          <li><strong>keywords</strong> help with SEO indexing.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>The <strong>&lt;head&gt;</strong> section stores metadata for browsers and search engines.</li>
          <li>Meta tags define encoding, description, author, and responsiveness.</li>
          <li>The <strong>&lt;link&gt;</strong> tag connects external styles and resources.</li>
          <li>The <strong>&lt;a&gt;</strong> tag creates clickable hyperlinks.</li>
          <li>Metadata improves SEO and user experience across devices.</li>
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

export default MetadataAndLinking;
