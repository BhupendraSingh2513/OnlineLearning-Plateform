import React from "react";

const ListsLinks = () => {
  return (
    <div className="min-h-screen w-full bg-[#f5f7fa] text-[#222] py-10 px-6">
      <div className="w-full bg-white shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 border-[#1a5276]">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1a5276] mb-6">
          🔗 HTML Lists & Links
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In HTML, <strong className="text-blue-600">lists</strong> and{" "}
          <strong className="text-blue-600">links</strong> are essential for
          organizing and connecting content. Lists help in structuring
          information, while links enable navigation between web pages or
          resources.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Lists Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          📋 Types of Lists in HTML
        </h2>
        <p className="text-lg mb-4">
          HTML provides three main types of lists to present content in an
          organized way:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">Ordered List (&lt;ol&gt;):</strong>{" "}
            Used for numbered lists (1, 2, 3...).
          </li>
          <li>
            <strong className="text-blue-600">Unordered List (&lt;ul&gt;):</strong>{" "}
            Used for bulleted lists.
          </li>
          <li>
            <strong className="text-blue-600">Description List (&lt;dl&gt;):</strong>{" "}
            Used for key–value or term–definition pairs.
          </li>
        </ul>

        {/* Ordered List Example */}
        <h3 className="text-xl font-semibold text-[#1a5276] mb-3">
          🔹 Example: Ordered List
        </h3>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<ol>
  <li>Wake up</li>
  <li>Brush teeth</li>
  <li>Have breakfast</li>
</ol>`}
        </pre>

        <p className="text-lg mb-8">
          ✅ Displays a list with numbers (1, 2, 3...) automatically assigned to
          each item.
        </p>

        {/* Unordered List Example */}
        <h3 className="text-xl font-semibold text-[#1a5276] mb-3">
          🔹 Example: Unordered List
        </h3>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<ul>
  <li>Apples</li>
  <li>Bananas</li>
  <li>Oranges</li>
</ul>`}
        </pre>

        <p className="text-lg mb-8">
          ✅ Displays a bulleted list. You can change bullet types using the{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            type
          </code>{" "}
          attribute (like <code>disc</code>, <code>circle</code>, or{" "}
          <code>square</code>).
        </p>

        {/* Description List Example */}
        <h3 className="text-xl font-semibold text-[#1a5276] mb-3">
          🔹 Example: Description List
        </h3>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<dl>
  <dt>HTML</dt>
  <dd>Structure of web pages</dd>
  <dt>CSS</dt>
  <dd>Styles the web pages</dd>
</dl>`}
        </pre>

        <p className="text-lg mb-8">
          ✅ Description lists are useful for glossaries, FAQs, or key–value
          definitions.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Links Section */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🌐 HTML Links
        </h2>
        <p className="text-lg mb-4">
          Links in HTML are created using the{" "}
          <strong className="text-blue-600">&lt;a&gt;</strong> tag, also known
          as the <strong className="text-blue-600">anchor element</strong>. They
          are used to connect one page to another or to external resources.
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">href:</strong> Defines the
            destination URL.
          </li>
          <li>
            <strong className="text-blue-600">target:</strong> Defines how the
            link opens (e.g.,{" "}
            <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
              _blank
            </code>{" "}
            opens in a new tab).
          </li>
          <li>
            <strong className="text-blue-600">title:</strong> Adds a tooltip
            when hovering over the link.
          </li>
        </ul>

        {/* Link Example */}
        <h3 className="text-xl font-semibold text-[#1a5276] mb-3">
          🔹 Example: HTML Link
        </h3>
        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`<a href="https://www.w3schools.com" target="_blank" title="Learn HTML">
  Visit W3Schools
</a>`}
        </pre>

        <p className="text-lg mb-8">
          ✅ This will open{" "}
          <strong className="text-blue-600">W3Schools</strong> in a new browser
          tab with a tooltip “Learn HTML”.
        </p>

        {/* Link Styling Example */}
        <h3 className="text-xl font-semibold text-[#1a5276] mb-3">
          🎨 Styling Links with CSS
        </h3>
        <p className="text-lg mb-4">
          You can style links using pseudo-classes like{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            :hover
          </code>
          ,{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            :visited
          </code>
          , and{" "}
          <code className="bg-gray-100 text-red-600 px-1.5 py-0.5 rounded">
            :active
          </code>
          .
        </p>

        <pre className="bg-gray-100 text-[#d63384] p-5 rounded-lg mb-4 overflow-x-auto">
{`a {
  color: blue;
  text-decoration: none;
}

a:hover {
  color: red;
  text-decoration: underline;
}`}
        </pre>

        <p className="text-lg mb-8">
          ✅ This makes links blue by default, and they turn red with underline
          on hover.
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Summary */}
        <h2 className="text-2xl font-semibold text-[#0d47a1] mb-3">
          🧾 Summary
        </h2>
        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className="text-blue-600">&lt;ol&gt;</strong> – Ordered
            (numbered) list
          </li>
          <li>
            <strong className="text-blue-600">&lt;ul&gt;</strong> – Unordered
            (bulleted) list
          </li>
          <li>
            <strong className="text-blue-600">&lt;dl&gt;</strong> – Description
            list
          </li>
          <li>
            <strong className="text-blue-600">&lt;a&gt;</strong> – Anchor tag
            for creating hyperlinks
          </li>
        </ul>

        <p className="text-lg mb-8">
          In short, lists organize information 🧾 and links connect the web 🌐 —
          together, they make the web structured and navigable!
        </p>

        <hr className="border-gray-300 my-8" />

        {/* Footer */}
        <footer className="text-center text-gray-600 text-sm mt-10">
          <p>
            <strong className="text-blue-600">Author:</strong> Bhupendra Singh
            <br />
            <strong className="text-blue-600">Upload Date:</strong> November
            2025
          </p>
        </footer>
      </div>
    </div>
  );
};

export default ListsLinks;
