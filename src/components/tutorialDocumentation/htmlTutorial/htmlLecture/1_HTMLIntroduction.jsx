import React, { useContext } from "react";
import { ThemeContext } from "../../../../contexts/ThemeContext";

const HTMLIntroduction = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen w-full py-10 px-6 transition-all duration-300 
      ${darkMode ? "bg-[#0f172a] text-gray-200" : "bg-[#f5f7fa] text-[#222]"}`}
    >
      <div
        className={`w-full shadow-lg rounded-none sm:rounded-xl p-10 sm:p-12 border-t-4 
        transition-all duration-300
        ${
          darkMode
            ? "bg-[#1e293b] border-[#38bdf8]" // dark mode colors
            : "bg-white border-[#1a5276]" // light mode colors
        }`}
      >
        <h1
          className={`text-3xl sm:text-4xl font-bold text-center mb-6 
          ${darkMode ? "text-[#38bdf8]" : "text-[#1a5276]"}`}
        >
          🌐 Introduction to HTML (HyperText Markup Language)
        </h1>

        <p className="text-lg mb-4">
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            HTML (HyperText Markup Language)
          </strong>{" "}
          is the standard language used to create and structure content on the
          web. It forms the{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            backbone of every website
          </strong>
          , defining the structure and layout of text, images, videos, and
          links.
        </p>

        <p className="text-lg mb-8">
          HTML works alongside{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            CSS
          </strong>{" "}
          and{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            JavaScript
          </strong>{" "}
          to create complete and interactive web experiences — where HTML
          provides structure 🧱, CSS adds style 🎨, and JavaScript brings
          interactivity ⚡.
        </p>

        <hr className="border-gray-500 my-8" />

        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Basic Structure of an HTML Document
        </h2>

        <p className="text-lg mb-4">
          Every HTML document starts with a basic structure that tells the
          browser how to interpret and display the content.
        </p>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<!DOCTYPE html>
<html>
  <head>
    <title>My First Web Page</title>
  </head>
  <body>
    <h1>Welcome to My Website!</h1>
    <p>This is my first web page.</p>
  </body>
</html>`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;!DOCTYPE html&gt;
            </strong>{" "}
            – Defines the document type (HTML5).
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;html&gt;
            </strong>{" "}
            – Root element containing all HTML content.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;head&gt;
            </strong>{" "}
            – Contains metadata, title, and linked files.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              &lt;body&gt;
            </strong>{" "}
            – Contains visible content like text, images, and links.
          </li>
        </ul>

        <hr className="border-gray-500 my-8" />

        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Common HTML Tags
        </h2>

        <p className="text-lg mb-4">
          HTML uses{" "}
          <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
            tags
          </strong>{" "}
          to structure and define elements on a web page.
        </p>

        <table
          className={`w-full border-collapse border text-center text-sm sm:text-base mb-6 
          ${darkMode ? "border-gray-600 text-gray-200" : "border-gray-300"}`}
        >
          <thead
            className={`${darkMode ? "bg-[#38bdf8] text-black" : "bg-[#1a5276] text-white"}`}
          >
            <tr>
              <th className="border p-2">Tag</th>
              <th className="border p-2">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">&lt;h1&gt;–&lt;h6&gt;</td>
              <td className="border p-2">
                Heading tags (h1 is the largest, h6 is the smallest)
              </td>
            </tr>
            <tr>
              <td className="border p-2">&lt;p&gt;</td>
              <td className="border p-2">Defines a paragraph of text</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;a&gt;</td>
              <td className="border p-2">Creates hyperlinks</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;img&gt;</td>
              <td className="border p-2">Displays an image</td>
            </tr>
            <tr>
              <td className="border p-2">&lt;ul&gt;, &lt;ol&gt;, &lt;li&gt;</td>
              <td className="border p-2">Creates lists</td>
            </tr>
          </tbody>
        </table>

        <hr className="border-gray-500 my-8" />

        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Attributes in HTML
        </h2>

        <pre
          className={`p-5 rounded-lg mb-6 overflow-x-auto 
          ${darkMode ? "bg-[#0f172a] text-pink-300" : "bg-gray-100 text-[#d63384]"}`}
        >
{`<a href="https://www.example.com" target="_blank">
  Visit Example Website
</a>`}
        </pre>

        <ul className="list-disc list-inside ml-4 mb-6 text-lg">
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>href</strong>{" "}
            – URL for a link.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>
              target="_blank"
            </strong>{" "}
            – Opens in new tab.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>src</strong>{" "}
            – Image source.
          </li>
          <li>
            <strong className={`${darkMode ? "text-blue-300" : "text-blue-600"}`}>alt</strong>{" "}
            – Alternate text for image.
          </li>
        </ul>

        <hr className="border-gray-500 my-8" />

        <h2
          className={`text-2xl font-semibold mb-3 
          ${darkMode ? "text-blue-300" : "text-[#0d47a1]"}`}
        >
          🔹 Importance of HTML
        </h2>

        <p className="text-lg mb-8">
          Without HTML, browsers wouldn’t know how to display text, images, or
          links. It provides structure, accessibility, and meaning to web
          content.
        </p>

        <hr className="border-gray-500 my-8" />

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

export default HTMLIntroduction;
