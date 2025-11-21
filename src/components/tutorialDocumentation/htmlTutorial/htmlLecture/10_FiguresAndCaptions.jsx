import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const FiguresAndCaptions = () => {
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
          className={`text-4xl font-bold text-center mb-8 transition-all
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🖼️ HTML — Figures & Captions
        </h1>

        {/* Introduction */}
        <p className="text-lg mb-4">
          The{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;figure&gt;
          </strong>{" "}
          and{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;figcaption&gt;
          </strong>{" "}
          tags group visual media with captions.
        </p>

        <p className="text-lg mb-6">
          These improve <strong>readability</strong>,{" "}
          <strong>accessibility</strong>, and <strong>SEO</strong>.
        </p>

        <hr className="border-gray-600 my-8" />

        {/* What is Figure */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 What is &lt;figure&gt; ?
        </h2>

        <p className="text-lg mb-4">
          A <strong>&lt;figure&gt;</strong> contains self-contained visual content.
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Used for images, diagrams, videos, charts, etc.</li>
          <li>Often paired with a caption.</li>
          <li>Can appear inside or outside main content flow.</li>
        </ul>

        <hr className="border-gray-600 my-8" />

        {/* Figcaption */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 What is &lt;figcaption&gt; ?
        </h2>

        <p className="text-lg mb-4">
          The <strong>&lt;figcaption&gt;</strong> provides a caption describing the figure.
        </p>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Must be first or last inside &lt;figure&gt;.</li>
          <li>Improves accessibility and clarity.</li>
        </ul>

        <hr className="border-gray-600 my-8" />

        {/* Example */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Example — Image with Caption
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto
            ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<figure>
  <img src="mountain.jpg" alt="Beautiful mountain view" width="400">
  <figcaption>Figure 1: A beautiful mountain landscape.</figcaption>
</figure>`}
        </pre>

        <div
          className={`p-6 rounded-lg mb-8 text-center border transition-all
            ${darkMode ? "bg-[#0f172a] border-[#38bdf8]" : "bg-[#eef5ff] border-[#1a5276]"}`}
        >
          <figure>
            <img
              src="https://via.placeholder.com/400x250.png?text=Mountain+View"
              alt="Mountain"
              className={`mx-auto rounded-lg shadow-md mb-2 border
                ${darkMode ? "border-gray-600" : "border-gray-300"}`}
            />
            <figcaption className="text-sm italic text-gray-400">
              Figure 1: A beautiful mountain landscape.
            </figcaption>
          </figure>
        </div>

        <p className="text-lg mb-6">
          Captions improve accessibility & give images meaningful context.
        </p>

        <hr className="border-gray-600 my-8" />

        {/* Video Example */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Example — Video / Code Snippet as Figure
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<figure>
  <video width="400" controls>
    <source src="demo.mp4" type="video/mp4">
  </video>
  <figcaption>Figure 2: Demo of Smart Health System.</figcaption>
</figure>`}
        </pre>

        <div
          className={`p-6 rounded-lg mb-8 text-center border transition-all
            ${darkMode ? "bg-[#0f172a] border-[#38bdf8]" : "bg-[#eef5ff] border-[#1a5276]"}`}
        >
          <figure>
            <video
              width="400"
              controls
              className={`mx-auto rounded-lg shadow-md mb-2 border
                ${darkMode ? "border-gray-600" : "border-gray-300"}`}
            >
              <source
                src="https://www.w3schools.com/html/mov_bbb.mp4"
                type="video/mp4"
              />
            </video>
            <figcaption className="text-sm italic text-gray-400">
              Figure 2: Embedded demo video using semantic figure tag.
            </figcaption>
          </figure>
        </div>

        <hr className="border-gray-600 my-8" />

        {/* Comparison Table */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Comparison — With & Without Figure
        </h2>

        <table
          className={`w-full border-collapse text-center text-sm sm:text-base mb-8
            ${darkMode ? "border-gray-600 text-gray-200" : "border-gray-300"}`}
        >
          <thead
            className={`${
              darkMode ? "bg-[#38bdf8] text-black" : "bg-[#1a5276] text-white"
            }`}
          >
            <tr>
              <th className="border p-2">Without &lt;figure&gt;</th>
              <th className="border p-2">With &lt;figure&gt;</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-2">Image & text not semantically related.</td>
              <td className="border p-2">Grouped & meaningful content.</td>
            </tr>
            <tr>
              <td className="border p-2">Poor accessibility.</td>
              <td className="border p-2">Screen-reader friendly.</td>
            </tr>
            <tr>
              <td className="border p-2">Weaker SEO structure.</td>
              <td className="border p-2">Improved SEO tagging.</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-600 my-8" />

        {/* Benefits */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🌟 Benefits of Using &lt;figure&gt; & &lt;figcaption&gt;
        </h2>

        <ul className="list-disc list-inside text-lg ml-4 mb-6">
          <li>Improves structure and clarity.</li>
          <li>Boosts SEO with descriptive captions.</li>
          <li>Enhances screen-reader accessibility.</li>
          <li>Keeps visual content organized.</li>
        </ul>

        <hr className="border-gray-600 my-8" />

        {/* Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📋 Summary
        </h2>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>&lt;figure&gt; → wraps independent media content.</li>
          <li>&lt;figcaption&gt; → gives caption/description.</li>
          <li>Improves usability, SEO, readability, accessibility.</li>
        </ul>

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

export default FiguresAndCaptions;
