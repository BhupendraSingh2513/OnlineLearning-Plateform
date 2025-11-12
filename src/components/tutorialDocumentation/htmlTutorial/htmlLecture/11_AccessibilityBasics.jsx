import React from "react";

const AccessibilityBasics = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-4 sm:px-8">
      <div className="w-full bg-white shadow-lg rounded-none p-8 sm:p-10 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#1a5276] mb-8">
          ♿ HTML — Accessibility Basics
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          <strong className="text-blue-600">Accessibility (A11y)</strong> in web
          design means building websites and applications that can be used by
          **everyone**, including people with disabilities.
        </p>

        <p className="text-lg mb-6">
          Accessible design improves usability for all users — whether they use
          screen readers, keyboards, or mobile devices.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Why Accessibility Matters */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🌍 Why Accessibility Matters
        </h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Makes content usable by people with disabilities.</li>
          <li>✅ Improves overall user experience for everyone.</li>
          <li>✅ Enhances SEO and site performance.</li>
          <li>✅ Required by many legal standards (like WCAG & ADA).</li>
          <li>✅ Promotes inclusion and equal access to information.</li>
        </ul>

        <hr className="border-gray-300 my-8" />

        {/* Alt Text Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🖼️ 1️⃣ Use Alt Text for Images
        </h2>
        <p className="text-lg mb-4">
          The <strong>alt</strong> attribute provides a **text description** of
          an image, so screen readers can explain what the image shows.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<img src="sunset.jpg" alt="Beautiful sunset over the mountains">`}
        </pre>

        <div className="flex justify-center mb-8">
          <img
            src="https://via.placeholder.com/400x250.png?text=Sunset+Example"
            alt="Beautiful sunset over mountains"
            className="rounded-lg shadow-md border border-gray-300"
          />
        </div>

        <p className="text-lg mb-6">
          ⚠️ If the image is purely decorative, use an empty alt:{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            alt=""
          </code>{" "}
          so that screen readers skip it.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Semantic HTML Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🧩 2️⃣ Use Semantic HTML
        </h2>
        <p className="text-lg mb-4">
          Semantic elements like{" "}
          <strong className="text-blue-600">&lt;header&gt;</strong>,{" "}
          <strong className="text-blue-600">&lt;nav&gt;</strong>,{" "}
          <strong className="text-blue-600">&lt;main&gt;</strong>,{" "}
          <strong className="text-blue-600">&lt;footer&gt;</strong> help assistive
          technologies understand your page structure.
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<header>
  <h1>My Website</h1>
  <nav>
    <a href="#about">About</a>
    <a href="#contact">Contact</a>
  </nav>
</header>`}
        </pre>

        <p className="text-lg mb-6">
          Semantic HTML automatically adds meaning and improves navigation for
          screen readers.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Keyboard Navigation */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          ⌨️ 3️⃣ Keyboard Accessibility
        </h2>
        <p className="text-lg mb-4">
          Every element on a webpage should be usable with a keyboard — not
          just a mouse. Users can navigate using the <strong>Tab</strong> key
          and activate elements with <strong>Enter</strong> or{" "}
          <strong>Space</strong>.
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>✅ Use <strong>&lt;button&gt;</strong> instead of clickable divs.</li>
          <li>✅ Use <strong>&lt;a href&gt;</strong> for navigation links.</li>
          <li>✅ Avoid removing focus outlines using CSS.</li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<button>Submit</button>
<a href="#home">Go to Home</a>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* ARIA Attributes */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🎧 4️⃣ ARIA Attributes
        </h2>
        <p className="text-lg mb-4">
          ARIA (Accessible Rich Internet Applications) attributes help make
          complex elements accessible when HTML alone isn’t enough.
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>
            <strong>aria-label:</strong> Adds a custom name for screen readers.
          </li>
          <li>
            <strong>aria-hidden:</strong> Hides decorative or duplicate content.
          </li>
          <li>
            <strong>role:</strong> Defines the element’s purpose (e.g., button, banner, dialog).
          </li>
        </ul>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-6 overflow-x-auto">
{`<button aria-label="Close dialog" role="button">❌</button>

<div aria-hidden="true">★ Decorative Star ★</div>`}
        </pre>

        <hr className="border-gray-300 my-8" />

        {/* Color Contrast */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🎨 5️⃣ Color Contrast and Text Readability
        </h2>
        <p className="text-lg mb-4">
          Text and background colors should have **enough contrast** to be
          readable for people with low vision or color blindness.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-[#000000] text-white p-4 rounded-lg text-center">
            ✅ Good Contrast
          </div>
          <div className="bg-[#cccccc] text-[#999999] p-4 rounded-lg text-center">
            ❌ Poor Contrast
          </div>
        </div>

        <p className="text-lg mb-6">
          Use tools like{" "}
          <a
            href="https://webaim.org/resources/contrastchecker/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            WebAIM Contrast Checker
          </a>{" "}
          to test readability.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Comparison Table */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📊 Common Accessibility Techniques
        </h2>

        <table className="w-full border-collapse border border-gray-300 text-center text-sm sm:text-base mb-8">
          <thead className="bg-[#1a5276] text-white">
            <tr>
              <th className="border border-gray-300 p-2">Technique</th>
              <th className="border border-gray-300 p-2">Purpose</th>
              <th className="border border-gray-300 p-2">Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Alt Text</td>
              <td className="border p-2">Describe images for screen readers</td>
              <td className="border p-2">&lt;img alt="Sunset view"&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">ARIA Label</td>
              <td className="border p-2">Custom label for non-text elements</td>
              <td className="border p-2">aria-label="Search Box"</td>
            </tr>
            <tr>
              <td className="border p-2">Keyboard Access</td>
              <td className="border p-2">Ensure tab navigation works</td>
              <td className="border p-2">&lt;button&gt;Submit&lt;/button&gt;</td>
            </tr>
            <tr>
              <td className="border p-2">Semantic HTML</td>
              <td className="border p-2">Provides structure and meaning</td>
              <td className="border p-2">&lt;nav&gt;Links&lt;/nav&gt;</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">📋 Summary</h2>
        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Accessibility ensures everyone can use your website.</li>
          <li>Use proper alt text, ARIA attributes, and keyboard support.</li>
          <li>Semantic HTML improves structure and readability.</li>
          <li>Maintain good color contrast and visible focus indicators.</li>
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

export default AccessibilityBasics;
