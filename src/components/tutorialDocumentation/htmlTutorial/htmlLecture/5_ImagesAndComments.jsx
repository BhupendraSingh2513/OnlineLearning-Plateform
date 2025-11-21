import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const ImagesAndComments = () => {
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
          🖼️ HTML — Images & Comments
        </h1>

        <p className="text-lg mb-4">
          In this lecture, we’ll learn how to add{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;img&gt;
          </strong>{" "}
          tags in HTML and how to use{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;!-- Comments --&gt;
          </strong>{" "}
          to make code readable.
        </p>

        <hr className="border-gray-500 my-8" />

        {/* Section 1: Images */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 The &lt;img&gt; Tag
        </h2>

        <p className="text-lg mb-4">
          The{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            &lt;img&gt;
          </strong>{" "}
          tag is used to insert an image. It is a <strong>self-closing</strong>{" "}
          tag.
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<img src="nature.jpg" alt="Beautiful Nature" width="400" height="300">`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>src:</strong> Image path.</li>
          <li><strong>alt:</strong> Text shown if image fails to load.</li>
          <li><strong>width & height:</strong> Image size.</li>
        </ul>

        <p className="text-lg mb-4">Example image:</p>

        <div className="flex justify-center mb-8">
          <img
            src="https://via.placeholder.com/300x200.png?text=Sample+Image"
            alt="Sample"
            className={`rounded-lg shadow-md border 
            ${darkMode ? "border-gray-600" : "border-gray-300"}`}
          />
        </div>

        <hr className="border-gray-500 my-8" />

        {/* Section 2: Advanced Attributes */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Image Attributes
        </h2>

        <p className="text-lg mb-4">
          Useful attributes for image performance & accessibility:
        </p>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li><strong>loading="lazy"</strong> — loads image only when visible.</li>
          <li><strong>decoding="async"</strong> — faster decoding.</li>
          <li><strong>title</strong> — shows tooltip.</li>
        </ul>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<img src="photo.jpg" alt="Sunset view" loading="lazy" decoding="async" title="Sunset">`}
        </pre>

        <hr className="border-gray-500 my-8" />

        {/* Section 3: Responsive Images */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Responsive Images
        </h2>

        <p className="text-lg mb-4">
          Use <strong>srcset</strong> and <strong>sizes</strong> for responsive
          images.
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<img 
  src="image-800.jpg"
  srcset="image-400.jpg 400w, image-800.jpg 800w, image-1200.jpg 1200w"
  sizes="(max-width: 600px) 100vw, 800px"
  alt="Mountain View"
/>`}
        </pre>

        <hr className="border-gray-500 my-8" />

        {/* Section 4: Comments */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          💬 HTML Comments
        </h2>

        <p className="text-lg mb-4">
          Comments are ignored by the browser and used to explain code.
        </p>

        <pre
          className={`p-5 rounded-lg mb-4 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<!-- This is a comment -->
<!-- Author: Bhupendra Singh -->
<!-- TODO: Replace placeholder image later -->`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>Use comments for explanations.</li>
          <li>They are not shown on the webpage.</li>
          <li>Never put sensitive data in comments.</li>
        </ul>

        <hr className="border-gray-500 my-8" />

        {/* Section 5: Summary */}
        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          📋 Summary
        </h2>

        <table
          className={`w-full border-collapse border text-center text-sm sm:text-base mb-8 
          ${darkMode ? "border-gray-600 text-gray-200" : "border-gray-300"}`}
        >
          <thead
            className={`${darkMode ? "bg-[#38bdf8] text-black" : "bg-[#1a5276] text-white"}`}
          >
            <tr>
              <th className="border p-2">Tag / Attribute</th>
              <th className="border p-2">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">&lt;img&gt;</td>
              <td className="border p-2">Displays images.</td>
            </tr>
            <tr>
              <td className="border p-2">alt</td>
              <td className="border p-2">Accessibility text.</td>
            </tr>
            <tr>
              <td className="border p-2">srcset / sizes</td>
              <td className="border p-2">Responsive images.</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;!-- comment --&gt;</td>
              <td className="border p-2">Code remarks.</td>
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

export default ImagesAndComments;
