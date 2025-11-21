import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const ListsLinks = () => {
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
        {/* Title */}
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🔗 HTML Lists & Links
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          In HTML,{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            lists
          </strong>{" "}
          and{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            links
          </strong>{" "}
          are essential for organizing and connecting content.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* Lists Section */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📋 Types of Lists in HTML
        </h2>

        <p className="text-lg mb-4">
          HTML provides three main types of lists to present content in an
          organized way:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Ordered List (&lt;ol&gt;):
            </strong>{" "}
            Used for numbered lists.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Unordered List (&lt;ul&gt;):
            </strong>{" "}
            Used for bulleted lists.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              Description List (&lt;dl&gt;):
            </strong>{" "}
            Used for key–value pairs.
          </li>
        </ul>

        {/* Ordered List Example */}
        <h3
          className={`text-xl font-semibold mb-3 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🔹 Example: Ordered List
        </h3>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<ol>
  <li>Wake up</li>
  <li>Brush teeth</li>
  <li>Have breakfast</li>
</ol>`}
        </pre>

        <p className="text-lg mb-8">
          ✅ Displays a list with numbers (1, 2, 3...) automatically.
        </p>

        {/* Unordered List Example */}
        <h3
          className={`text-xl font-semibold mb-3 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🔹 Example: Unordered List
        </h3>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<ul>
  <li>Apples</li>
  <li>Bananas</li>
  <li>Oranges</li>
</ul>`}
        </pre>

        <p className="text-lg mb-8">
          ✅ Bulleted list. You can change bullet style with{" "}
          <code
            className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
          >
            type
          </code>
          .
        </p>

        {/* Description List Example */}
        <h3
          className={`text-xl font-semibold mb-3 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🔹 Example: Description List
        </h3>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<dl>
  <dt>HTML</dt>
  <dd>Structure of web pages</dd>
  <dt>CSS</dt>
  <dd>Styles the web pages</dd>
</dl>`}
        </pre>

        <p className="text-lg mb-8">✅ Useful for definitions or FAQs.</p>

        <hr className="border-gray-500 my-8" />

        {/* Links Section */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🌐 HTML Links
        </h2>

        <p className="text-lg mb-4">
          Links are created using the{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;a&gt;
          </strong>{" "}
          tag.
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              href:
            </strong>{" "}
            Destination URL.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              target:
            </strong>{" "}
            How link opens —{" "}
            <code
              className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
            >
              _blank
            </code>{" "}
            opens new tab.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              title:
            </strong>{" "}
            Adds tooltip.
          </li>
        </ul>

        {/* Link Example */}
        <h3
          className={`text-xl font-semibold mb-3 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🔹 Example: HTML Link
        </h3>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<a href="https://www.w3schools.com" target="_blank" title="Learn HTML">
  Visit W3Schools
</a>`}
        </pre>

        <p className="text-lg mb-8">
          Opens W3Schools in a new tab with a tooltip.
        </p>

        {/* Link Styling */}
        <h3
          className={`text-xl font-semibold mb-3 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🎨 Styling Links with CSS
        </h3>

        <p className="text-lg mb-4">
          You can use pseudo-classes like{" "}
          <code
            className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
          >
            :hover
          </code>{" "}
          /{" "}
          <code
            className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
          >
            :visited
          </code>{" "}
          /{" "}
          <code
            className={`${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-red-600"} px-1.5 py-0.5 rounded`}
          >
            :active
          </code>
          .
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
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
          Hover turns link red with underline.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🧾 Summary
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;ol&gt;
            </strong>{" "}
            – Ordered list
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;ul&gt;
            </strong>{" "}
            – Unordered list
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;dl&gt;
            </strong>{" "}
            – Description list
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;a&gt;
            </strong>{" "}
            – Link element
          </li>
        </ul>

        <p className="text-lg mb-8">
          Lists organize information 🧾 and links connect the web 🌐.
        </p>

        <hr className="border-gray-500 my-8" />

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

export default ListsLinks;
