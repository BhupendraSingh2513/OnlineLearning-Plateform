import React from "react";

const BestPractices = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          💎 HTML — Best Practices
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          Writing clean and semantic HTML is the foundation of every great
          website. Following best practices ensures that your webpages are{" "}
          <strong>readable</strong>, <strong>accessible</strong>,{" "}
          <strong>SEO-friendly</strong>, and <strong>easy to maintain</strong>.
        </p>

        <p className="text-lg mb-6">
          Let’s explore the most important HTML best practices every developer
          should follow. 👇
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Section 1 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          1️⃣ Use Proper Doctype and HTML Structure
        </h2>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Webpage</title>
  </head>
  <body>
    <h1>Hello World!</h1>
  </body>
</html>`}
        </pre>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Always start with <code>&lt;!DOCTYPE html&gt;</code>.</li>
          <li>✅ Include <code>lang</code> attribute for accessibility.</li>
          <li>✅ Use proper meta tags for character encoding and responsiveness.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section 2 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          2️⃣ Write Semantic HTML
        </h2>

        <p className="text-lg mb-4">
          Use semantic tags to give meaning to your content. This improves
          accessibility and SEO.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<!-- ❌ Bad Example -->
<div id="header">My Website</div>

<!-- ✅ Good Example -->
<header>My Website</header>`}
        </pre>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>
            Use <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>,{" "}
            <code>&lt;footer&gt;</code> for page layout.
          </li>
          <li>
            Use <code>&lt;article&gt;</code>, <code>&lt;section&gt;</code>,{" "}
            <code>&lt;aside&gt;</code> for structured content.
          </li>
          <li>
            Use <code>&lt;nav&gt;</code> for navigation links.
          </li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section 3 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          3️⃣ Keep HTML Clean and Readable
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Use consistent indentation (2 or 4 spaces).</li>
          <li>✅ Close all tags properly.</li>
          <li>✅ Avoid inline CSS or JavaScript — keep structure and logic separate.</li>
          <li>✅ Use meaningful class and id names.</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<!-- ❌ Bad -->
<div class="bluebox2">Click</div>

<!-- ✅ Good -->
<div class="btn-primary">Click</div>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section 4 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          4️⃣ Add Alt Text to Images
        </h2>

        <p className="text-lg mb-4">
          Always use the <code>alt</code> attribute for images to make content
          accessible to screen readers and improve SEO.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<img src="nature.jpg" alt="Beautiful mountain landscape">`}
        </pre>

        <p className="text-lg mb-6">
          If the image is decorative, use{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            alt=""
          </code>{" "}
          so it’s ignored by screen readers.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Section 5 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          5️⃣ Optimize for Performance
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Minimize HTML, CSS, and JS files.</li>
          <li>✅ Use optimized, responsive images (WebP preferred).</li>
          <li>✅ Load scripts at the bottom or use <code>defer</code>.</li>
          <li>✅ Use caching and a content delivery network (CDN).</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<script src="main.js" defer></script>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section 6 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          6️⃣ Accessibility and ARIA Support
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Always use proper heading order (h1 → h2 → h3).</li>
          <li>✅ Label all form inputs properly.</li>
          <li>✅ Use ARIA attributes for dynamic content.</li>
          <li>✅ Ensure good color contrast and keyboard navigation.</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<button aria-label="Close popup">❌</button>
<input type="text" aria-required="true" placeholder="Enter your name">`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Section 7 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          7️⃣ Use Meta Tags and SEO-friendly Practices
        </h2>

        <p className="text-lg mb-4">
          Proper meta tags and structured content improve visibility on search
          engines.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<meta name="description" content="Learn HTML Best Practices">
<meta name="keywords" content="HTML, web development, coding, SEO">`}
        </pre>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Always include a descriptive title.</li>
          <li>✅ Use proper heading hierarchy.</li>
          <li>✅ Add relevant meta descriptions and keywords.</li>
          <li>✅ Use <code>&lt;a&gt;</code> tags with descriptive link text.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Section 8 */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          8️⃣ Validate Your HTML Code
        </h2>

        <p className="text-lg mb-4">
          Always validate your HTML to catch errors early and ensure your code
          meets web standards.
        </p>

        <p className="text-lg mb-6">
          ✅ Use the{" "}
          <a
            href="https://validator.w3.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            W3C HTML Validator
          </a>{" "}
          to test your webpage.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Summary — HTML Best Practices Checklist
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Always use proper structure and Doctype.</li>
          <li>✅ Write semantic, meaningful markup.</li>
          <li>✅ Keep code clean, readable, and accessible.</li>
          <li>✅ Optimize for performance and SEO.</li>
          <li>✅ Validate your HTML regularly.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600">Upload Date:</strong> November 2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default BestPractices;
